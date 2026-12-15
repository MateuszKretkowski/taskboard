namespace TaskBoard.Api.Http;

using System.Security.Claims;

public static class ClamsPrincipalExtensions
{
    public static Guid GetUserId(this ClaimsPrincipal user)
    {
        string value = user.FindFirstValue(ClaimTypes.NameIdentifier)
        ?? throw new InvalidOperationException("Missing user identifier.");
        return Guid.Parse(value);
    }
}