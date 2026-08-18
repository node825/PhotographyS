using Microsoft.AspNetCore.Mvc;
using Photographynet.Application.Contracts;
using Photographynet.Application.Dtos;

namespace Photographynet.Api.Controllers;

[ApiController]
[Route("api/bookings")]
public class BookingsController(IBookingService bookingService) : ControllerBase
{
    [HttpPost("sessions")]
    public async Task<IActionResult> CreateBooking(
        [FromBody] BookingRequestCreateDto request,
        CancellationToken cancellationToken)
    {
        if (!ModelState.IsValid)
        {
            return ValidationProblem(ModelState);
        }

        try
        {
            var result = await bookingService.CreateBookingRequestAsync(request, cancellationToken);
            return Ok(result);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpPost("orders")]
    public async Task<IActionResult> CreateOrder(
        [FromBody] PhotoOrderCreateDto request,
        CancellationToken cancellationToken)
    {
        if (!ModelState.IsValid)
        {
            return ValidationProblem(ModelState);
        }

        try
        {
            var result = await bookingService.CreatePhotoOrderRequestAsync(request, cancellationToken);
            return Ok(result);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }
}