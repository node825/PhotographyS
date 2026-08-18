using Photographynet.Domain.Enums;

namespace Photographynet.Domain.Entities;

public class PhotoOrderRequest
{
    public int Id { get; set; }
    public int PhotoPackageId { get; set; }
    public string ParentName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string ChildName { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public OrderStatus Status { get; set; }
    public DateTime CreatedAtUtc { get; set; }
}