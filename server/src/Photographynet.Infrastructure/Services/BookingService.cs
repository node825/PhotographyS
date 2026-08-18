using Microsoft.EntityFrameworkCore;
using Photographynet.Application.Contracts;
using Photographynet.Application.Dtos;
using Photographynet.Domain.Entities;
using Photographynet.Domain.Enums;
using Photographynet.Infrastructure.Persistence;

namespace Photographynet.Infrastructure.Services;

public class BookingService(AppDbContext dbContext) : IBookingService
{
    public async Task<CreatedResponseDto> CreateBookingRequestAsync(
        BookingRequestCreateDto request,
        CancellationToken cancellationToken = default)
    {
        var selectedSlot = await dbContext.TimeSlots
            .FirstOrDefaultAsync(x => x.Id == request.TimeSlotId, cancellationToken);

        if (selectedSlot is null || !selectedSlot.IsAvailable)
        {
            throw new InvalidOperationException("הסלוט שנבחר אינו זמין.");
        }

        selectedSlot.IsAvailable = false;

        var booking = new BookingRequest
        {
            TimeSlotId = request.TimeSlotId,
            ParentName = request.ParentName,
            Email = request.Email,
            Phone = request.Phone,
            ChildName = request.ChildName,
            Notes = request.Notes,
            Status = BookingStatus.New,
            CreatedAtUtc = DateTime.UtcNow
        };

        dbContext.BookingRequests.Add(booking);
        await dbContext.SaveChangesAsync(cancellationToken);

        return new CreatedResponseDto(booking.Id, "בקשת התיאום התקבלה בהצלחה. נחזור אליך בהקדם.");
    }

    public async Task<CreatedResponseDto> CreatePhotoOrderRequestAsync(
        PhotoOrderCreateDto request,
        CancellationToken cancellationToken = default)
    {
        var packageExists = await dbContext.PhotoPackages
            .AnyAsync(x => x.Id == request.PhotoPackageId, cancellationToken);

        if (!packageExists)
        {
            throw new InvalidOperationException("חבילת הצילום שנבחרה אינה קיימת.");
        }

        var order = new PhotoOrderRequest
        {
            PhotoPackageId = request.PhotoPackageId,
            ParentName = request.ParentName,
            Email = request.Email,
            Phone = request.Phone,
            ChildName = request.ChildName,
            Message = request.Message,
            Status = OrderStatus.New,
            CreatedAtUtc = DateTime.UtcNow
        };

        dbContext.PhotoOrderRequests.Add(order);
        await dbContext.SaveChangesAsync(cancellationToken);

        return new CreatedResponseDto(order.Id, "בקשת ההזמנה התקבלה. ניצור איתך קשר לתיאום המשך.");
    }
}