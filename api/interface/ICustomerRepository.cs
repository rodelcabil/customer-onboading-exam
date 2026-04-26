using System.Collections.Generic;
using System.Threading.Tasks;

public interface ICustomerRepository
{
    Task<String> CreateCustomerAsync(CustomerModel customer);
    Task<CustomerModel?> GetCustomerByIdAsync(int id);
    Task<List<CustomerModel>> GetAllCustomersAsync();
}