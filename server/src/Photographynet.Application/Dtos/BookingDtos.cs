using System.ComponentModel.DataAnnotations;

namespace Photographynet.Application.Dtos;

public class BookingRequestCreateDto
{
    [Required]
    public int TimeSlotId { get; set; }

    [Required]
    [MaxLength(120)]
    public string ParentName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [MaxLength(256)]
    public string Email { get; set; } = string.Empty;

    [Required]
    [MaxLength(50)]
    public string Phone { get; set; } = string.Empty;

    [Required]
    [MaxLength(120)]
    public string ChildName { get; set; } = string.Empty;

    [MaxLength(800)]
    public string Notes { get; set; } = string.Empty;
}

public class PhotoOrderCreateDto
{
    [Required]
    public int PhotoPackageId { get; set; }

    [Required]
    [MaxLength(120)]
    public string ParentName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [MaxLength(256)]
    public string Email { get; set; } = string.Empty;

    [Required]
    [MaxLength(50)]
    public string Phone { get; set; } = string.Empty;

    [Required]
    [MaxLength(120)]
    public string ChildName { get; set; } = string.Empty;

    [MaxLength(800)]
    public string Message { get; set; } = string.Empty;
}

public record CreatedResponseDto(int Id, string Message);