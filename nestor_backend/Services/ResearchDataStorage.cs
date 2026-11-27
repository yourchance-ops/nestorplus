using System.Globalization;
using System.Net;
using System.Net.Http.Headers;
using Google;
using Google.Apis.Auth.OAuth2;
using Google.Cloud.Storage.V1;

namespace Nestor.Services;

public sealed class ResearchDataStorage(IConfiguration configuration)
{
    private static readonly UrlSigner.Options SigningOptions = UrlSigner.Options
        .FromDuration(TimeSpan.FromMinutes(5))
        .WithSigningVersion(SigningVersion.V4);

    private readonly string bucket = configuration["ResearchData:Bucket"]?.Trim() ?? "";
    private readonly Lazy<StorageClient> client = new(() => StorageClient.Create());
    private readonly Lazy<UrlSigner> signer = new(() => UrlSigner.FromCredential(GoogleCredential.GetApplicationDefault()));

    public bool IsConfigured => bucket.Length > 0;

    public async Task<ResearchDataPage> ListAsync(string? pageToken, CancellationToken cancellationToken)
    {
        var options = new ListObjectsOptions { PageSize = 100, PageToken = pageToken };
        var pages = client.Value.ListObjectsAsync(bucket, options: options).AsRawResponses();
        await using var enumerator = pages.GetAsyncEnumerator(cancellationToken);
        if (!await enumerator.MoveNextAsync())
        {
            return new ResearchDataPage([], null);
        }

        var page = enumerator.Current;
        string[] files = page.Items?.Where(item => IsFile(item.Name)).Select(item => item.Name).ToArray() ?? [];
        return new ResearchDataPage(files, page.NextPageToken);
    }

    public async Task<string?> CreateDownloadUrlAsync(string name, CancellationToken cancellationToken)
    {
        if (!IsFile(name))
        {
            return null;
        }

        long generation;
        try
        {
            var file = await client.Value.GetObjectAsync(bucket, name, cancellationToken: cancellationToken);
            generation = file.Generation ?? throw new InvalidOperationException("Cloud Storage returned an object without a generation.");
        }
        catch (GoogleApiException ex) when (ex.HttpStatusCode == HttpStatusCode.NotFound)
        {
            return null;
        }

        var attachment = new ContentDispositionHeaderValue("attachment")
        {
            FileNameStar = name[(name.LastIndexOf('/') + 1)..],
        };
        var query = new Dictionary<string, IEnumerable<string>>
        {
            ["response-content-disposition"] = [attachment.ToString()],
            ["generation"] = [generation.ToString(CultureInfo.InvariantCulture)],
        };
        var request = UrlSigner.RequestTemplate.FromBucket(bucket).WithObjectName(name).WithQueryParameters(query);

        return await signer.Value.SignAsync(request, SigningOptions, cancellationToken);
    }

    private static bool IsFile(string name) => !name.EndsWith('/');
}

public sealed record ResearchDataPage(string[] Files, string? NextPageToken);
