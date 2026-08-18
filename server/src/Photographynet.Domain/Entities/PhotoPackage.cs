namespace Photographynet.Domain.Entities;

public class PhotoPackage
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string PriceLabel { get; set; } = string.Empty;
}