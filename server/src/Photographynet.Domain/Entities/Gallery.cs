namespace Photographynet.Domain.Entities;

public class Gallery
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public ICollection<Photo> Photos { get; set; } = new List<Photo>();
}