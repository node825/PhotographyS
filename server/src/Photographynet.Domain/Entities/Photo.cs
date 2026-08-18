namespace Photographynet.Domain.Entities;

public class Photo
{
    public int Id { get; set; }
    public int GalleryId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
    public Gallery? Gallery { get; set; }
}