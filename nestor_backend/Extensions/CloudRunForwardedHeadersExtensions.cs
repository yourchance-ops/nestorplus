using System.Net;
using Microsoft.AspNetCore.HttpOverrides;

namespace Nestor.Extensions;

internal static class CloudRunForwardedHeadersExtensions
{
    private static readonly IPAddress CloudRunProxyAddress = IPAddress.Parse("169.254.1.1");

    internal static void UseCloudRunForwardedFor(this WebApplication app, IPAddress? loadBalancerAddress)
    {
        app.Use((context, next) =>
        {
            var headers = context.Request.Headers;
            string headerName = ForwardedHeadersDefaults.XForwardedForHeaderName;
            if (headers.TryGetValue(headerName, out var forwardedFor))
            {
                // Each Google proxy appends its entries after any client-supplied prefix. Cloud Run
                // may end the chain with its proxy address. The external load balancer adds its
                // forwarding-rule address after the client address it observed.
                var entries = forwardedFor.ToString().Split(',', StringSplitOptions.TrimEntries);
                int index = entries.Length - 1;
                if (IsAddress(entries[index], CloudRunProxyAddress))
                    index--;
                if (index >= 0 && loadBalancerAddress is not null && IsAddress(entries[index], loadBalancerAddress))
                    index--;

                if (index >= 0 && IPAddress.TryParse(entries[index], out var clientAddress))
                    headers[headerName] = clientAddress.ToString();
                else
                    headers.Remove(headerName);
            }

            return next(context);
        });
    }

    private static bool IsAddress(string value, IPAddress expected)
    {
        if (!IPAddress.TryParse(value, out var address))
            return false;

        return (address.IsIPv4MappedToIPv6 ? address.MapToIPv4() : address).Equals(expected);
    }
}
