using Photographynet.Application.Dtos;

namespace Photographynet.Application.Contracts;

public interface IPublicContentService
{
    Task<SiteContentDto> GetHomeContentAsync(CancellationToken cancellationToken = default);
    Task<SiteContentDto> GetAboutContentAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyCollection<GalleryDto>> GetGalleriesAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyCollection<TimeSlotDto>> GetAvailableTimeSlotsAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyCollection<PhotoPackageDto>> GetPhotoPackagesAsync(CancellationToken cancellationToken = default);
}