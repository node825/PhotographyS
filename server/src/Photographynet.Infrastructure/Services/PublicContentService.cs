using Microsoft.EntityFrameworkCore;
using Photographynet.Application.Contracts;
using Photographynet.Application.Dtos;
using Photographynet.Infrastructure.Persistence;

namespace Photographynet.Infrastructure.Services;

public class PublicContentService(AppDbContext dbContext) : IPublicContentService
{
    public async Task<SiteContentDto> GetHomeContentAsync(CancellationToken cancellationToken = default)
    {
        var content = await dbContext.SiteContents
            .AsNoTracking()
            .FirstOrDefaultAsync(x => x.Key == "home", cancellationToken);

        return content is null
            ? new SiteContentDto("ברוכים הבאים", "תוכן בית יופיע כאן.")
            : new SiteContentDto(content.Title, content.Description);
    }

    public async Task<SiteContentDto> GetAboutContentAsync(CancellationToken cancellationToken = default)
    {
        var content = await dbContext.SiteContents
            .AsNoTracking()
            .FirstOrDefaultAsync(x => x.Key == "about", cancellationToken);

        return content is null
            ? new SiteContentDto("אודות", "פרטי הסטודיו יופיעו כאן.")
            : new SiteContentDto(content.Title, content.Description);
    }

    public async Task<IReadOnlyCollection<GalleryDto>> GetGalleriesAsync(CancellationToken cancellationToken = default)
    {
        return await dbContext.Galleries
            .AsNoTracking()
            .Include(x => x.Photos)
            .OrderBy(x => x.Id)
            .Select(g => new GalleryDto(
                g.Id,
                g.Name,
                g.Description,
                g.Photos
                    .OrderBy(p => p.Id)
                    .Select(p => new PhotoDto(p.Id, p.Title, p.ImageUrl))
                    .ToList()))
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyCollection<TimeSlotDto>> GetAvailableTimeSlotsAsync(CancellationToken cancellationToken = default)
    {
        return await dbContext.TimeSlots
            .AsNoTracking()
            .Where(x => x.IsAvailable)
            .OrderBy(x => x.Date)
            .ThenBy(x => x.StartTime)
            .Select(x => new TimeSlotDto(
                x.Id,
                x.Date.ToString("yyyy-MM-dd"),
                x.StartTime.ToString("HH:mm"),
                x.EndTime.ToString("HH:mm")))
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyCollection<PhotoPackageDto>> GetPhotoPackagesAsync(CancellationToken cancellationToken = default)
    {
        return await dbContext.PhotoPackages
            .AsNoTracking()
            .OrderBy(x => x.Id)
            .Select(x => new PhotoPackageDto(x.Id, x.Name, x.Description, x.PriceLabel))
            .ToListAsync(cancellationToken);
    }
}