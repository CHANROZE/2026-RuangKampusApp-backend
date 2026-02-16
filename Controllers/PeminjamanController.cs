using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RuangKampusApi.Data;
using RuangKampusApi.Models;

namespace RuangKampusApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PeminjamanController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public PeminjamanController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Peminjaman (Tugas 9: Read)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Peminjaman>>> GetPeminjamans()
        {
            // Ambil semua data dari tabel Peminjamans
            return await _context.Peminjamans.ToListAsync();
        }

        // POST: api/Peminjaman (Tugas 8: Validasi & Tugas 9: Create)
        [HttpPost]
        public async Task<ActionResult<Peminjaman>> PostPeminjaman(Peminjaman peminjaman)
        {
            // Tugas 8: Validasi sederhana (Nama & Ruangan tidak boleh kosong)
            if (string.IsNullOrEmpty(peminjaman.Nama) || string.IsNullOrEmpty(peminjaman.Ruangan))
            {
                return BadRequest("Nama dan Ruangan harus diisi!");
            }

            _context.Peminjamans.Add(peminjaman);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetPeminjamans), new { id = peminjaman.Id }, peminjaman);
        }

        // DELETE: api/Peminjaman/5 (Tugas 9: Delete)
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePeminjaman(int id)
        {
            var data = await _context.Peminjamans.FindAsync(id);
            if (data == null) return NotFound();

            _context.Peminjamans.Remove(data);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}