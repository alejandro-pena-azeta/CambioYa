using ApiService.Models.Entities;
using Microsoft.EntityFrameworkCore;

namespace ApiService.DbContexts;

public sealed class CambioYaDbContext(DbContextOptions<CambioYaDbContext> options) : DbContext(options)
{
    public DbSet<CurrencyDefinition> CurrencyDefinitions => Set<CurrencyDefinition>();
    public DbSet<CurrencyRate> CurrencyRates => Set<CurrencyRate>();
    public DbSet<Quote> Quotes => Set<Quote>();
}
