namespace Photographynet.Application.Dtos;

public record GalleryDto(int Id, string Name, string Description, IReadOnlyCollection<PhotoDto> Photos);

public record PhotoDto(int Id, string Title, string ImageUrl);