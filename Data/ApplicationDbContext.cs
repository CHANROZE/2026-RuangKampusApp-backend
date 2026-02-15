using Microsoft.EntityFrameworkCore;
using RuangKampusApi.Models; 

namespace RuangKampusApi.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        // Daftarkan Model (Tabel) kamu di sini
        // Contoh: public DbSet<Ruangan> Ruangans { get; set; }
        //public DbSet<peminjaman> peminjaman { get; set; }
    }
}