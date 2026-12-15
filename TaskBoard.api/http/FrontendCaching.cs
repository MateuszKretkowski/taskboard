using Microsoft.AspNetCore.StaticFiles;

namespace TaskBoard.Api.Http;

public static class FrontendCaching
{
    public static void ApplyHeaders(StaticFileResponseContext context)
    {
        var headers = context.Context.Response.Headers;
        headers.CacheControl = context.Context.Request.Path.StartsWithSegments("/assets")
            ? "public, max-age=31536000, immutable"
            : "no-cache";
    }
}