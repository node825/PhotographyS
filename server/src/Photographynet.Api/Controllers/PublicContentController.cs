using Microsoft.AspNetCore.Mvc;
using Photographynet.Application.Contracts;

namespace Photographynet.Api.Controllers;

[ApiController]
[Route("api/public")]
public class PublicContentController(IPublicContentService publicContentService) : ControllerBase
{
    [HttpGet("home")]
    public async Task<IActionResult> GetHomeContent(CancellationToken cancellationToken)
    {
        var result = await publicContentService.GetHomeContentAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("about")]
    public async Task<IActionResult> GetAboutContent(CancellationToken cancellationToken)
    {
        var result = await publicContentService.GetAboutContentAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("galleries")]
    public async Task<IActionResult> GetGalleries(CancellationToken cancellationToken)
    {
        var result = await publicContentService.GetGalleriesAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("calendar/slots")]
    public async Task<IActionResult> GetTimeSlots(CancellationToken cancellationToken)
    {
        var result = await publicContentService.GetAvailableTimeSlotsAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("packages")]
    public async Task<IActionResult> GetPackages(CancellationToken cancellationToken)
    {
        var result = await publicContentService.GetPhotoPackagesAsync(cancellationToken);
        return Ok(result);
    }
}