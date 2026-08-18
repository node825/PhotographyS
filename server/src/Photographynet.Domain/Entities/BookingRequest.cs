using Photographynet.Domain.Enums;

namespace Photographynet.Domain.Entities;

public class BookingRequest
{
    public int Id { get; set; }
    public int TimeSlotId { get; set; }
    public string ParentName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string ChildName { get; set; } = string.Empty;
    public string Notes { get; set; } = string.Empty;
    public BookingStatus Status { get; set; }
    public DateTime CreatedAtUtc { get; set; }
}