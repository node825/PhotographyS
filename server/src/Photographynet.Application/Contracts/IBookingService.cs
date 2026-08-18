using Photographynet.Application.Dtos;

namespace Photographynet.Application.Contracts;

public interface IBookingService
{
    Task<CreatedResponseDto> CreateBookingRequestAsync(BookingRequestCreateDto request, CancellationToken cancellationToken = default);
    Task<CreatedResponseDto> CreatePhotoOrderRequestAsync(PhotoOrderCreateDto request, CancellationToken cancellationToken = default);
}