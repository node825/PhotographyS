using Microsoft.EntityFrameworkCore;
using Photographynet.Domain.Entities;

namespace Photographynet.Infrastructure.Persistence;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<SiteContent> SiteContents => Set<SiteContent>();
    public DbSet<Gallery> Galleries => Set<Gallery>();
    public DbSet<Photo> Photos => Set<Photo>();
    public DbSet<TimeSlot> TimeSlots => Set<TimeSlot>();
    public DbSet<PhotoPackage> PhotoPackages => Set<PhotoPackage>();
    public DbSet<BookingRequest> BookingRequests => Set<BookingRequest>();
    public DbSet<PhotoOrderRequest> PhotoOrderRequests => Set<PhotoOrderRequest>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<SiteContent>().HasIndex(x => x.Key).IsUnique();
        modelBuilder.Entity<Gallery>()
            .HasMany(g => g.Photos)
            .WithOne(p => p.Gallery)
            .HasForeignKey(p => p.GalleryId);

        modelBuilder.Entity<SiteContent>().HasData(
            new SiteContent
            {
                Id = 1,
                Key = "home",
                Title = "רגעים קטנים, זיכרונות גדולים",
                Description = "צילום ילדים בסגנון טבעי, רך ויוקרתי שמספר את הסיפור המשפחתי שלכם."
            },
            new SiteContent
            {
                Id = 2,
                Key = "about",
                Title = "אודות הסטודיו",
                Description = "אני מתמחה בצילום ילדים באור טבעי עם חוויה רגועה, אישית וקשובה לכל משפחה."
            }
        );

        modelBuilder.Entity<Gallery>().HasData(
            new Gallery { Id = 1, Name = "גילאי שנה-שלוש", Description = "רוך, צבעים עדינים והמון חיוך טבעי." },
            new Gallery { Id = 2, Name = "צילומי אחים", Description = "רגעים אמיתיים של קשר ומשחק." }
        );

        modelBuilder.Entity<Photo>().HasData(
            new Photo { Id = 1, GalleryId = 1, Title = "חיוך ראשון", ImageUrl = "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=80" },
            new Photo { Id = 2, GalleryId = 1, Title = "רגע שקט", ImageUrl = "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80" },
            new Photo { Id = 3, GalleryId = 2, Title = "חיוך משותף", ImageUrl = "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80" },
            new Photo { Id = 4, GalleryId = 2, Title = "זיכרון משפחתי", ImageUrl = "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1200&q=80" }
        );

        modelBuilder.Entity<TimeSlot>().HasData(
            new TimeSlot { Id = 1, Date = new DateOnly(2026, 5, 3), StartTime = new TimeOnly(9, 0), EndTime = new TimeOnly(9, 30), IsAvailable = true },
            new TimeSlot { Id = 2, Date = new DateOnly(2026, 5, 3), StartTime = new TimeOnly(10, 0), EndTime = new TimeOnly(10, 30), IsAvailable = true },
            new TimeSlot { Id = 3, Date = new DateOnly(2026, 5, 4), StartTime = new TimeOnly(16, 0), EndTime = new TimeOnly(16, 30), IsAvailable = true },
            new TimeSlot { Id = 4, Date = new DateOnly(2026, 5, 5), StartTime = new TimeOnly(17, 0), EndTime = new TimeOnly(17, 30), IsAvailable = true }
        );

        modelBuilder.Entity<PhotoPackage>().HasData(
            new PhotoPackage { Id = 1, Name = "Classic", Description = "45 דקות צילום, 12 תמונות ערוכות", PriceLabel = "החל מ-890 ש\"ח" },
            new PhotoPackage { Id = 2, Name = "Signature", Description = "60 דקות צילום, 20 תמונות ערוכות", PriceLabel = "החל מ-1,250 ש\"ח" },
            new PhotoPackage { Id = 3, Name = "Legacy", Description = "90 דקות צילום, 30 תמונות + אלבום קטן", PriceLabel = "החל מ-1,790 ש\"ח" }
        );

        base.OnModelCreating(modelBuilder);
    }
}