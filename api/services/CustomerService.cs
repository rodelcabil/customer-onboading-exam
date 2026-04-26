using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

public class CustomerService : ICustomerRepository
{
    private readonly AppDbContext _context;

    public CustomerService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<String> CreateCustomerAsync(CustomerModel customer)
    {
        string status = "";

        if(customer == null){
            status = "No Customer Information.";
            return status;
        }
        customer.DateCreated = DateTime.Now;
        _context.CustomerList.Add(customer);
        await _context.SaveChangesAsync();
        status = "Successfully Added!";
        return status;
    }

    public async Task<CustomerModel?> GetCustomerByIdAsync(int id)
    {
        return await _context.CustomerList.FindAsync(id);
    }

    public async Task<List<CustomerModel>> GetAllCustomersAsync()
    {
        return await _context.CustomerList.ToListAsync();
    }
}