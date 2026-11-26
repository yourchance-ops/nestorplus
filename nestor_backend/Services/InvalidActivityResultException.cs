namespace Nestor.Services;

public sealed class InvalidActivityResultException(string message) : ArgumentException(message)
{
}
