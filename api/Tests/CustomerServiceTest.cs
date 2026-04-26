using Microsoft.AspNetCore.Mvc; 
using Xunit;
using Moq;
using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using api.Controllers;

public class CustomerServiceTests
{

    private AppDbContext GetDbContext()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;

        return new AppDbContext(options);
    }

    [Fact]
    public async Task CreateCustomer_Valid_SavesCustomer()
    {
        var context = GetDbContext();
        var service = new CustomerService(context);

        var model = new CustomerModel { FirstName = "Test", LastName = "Account", Email = "testemail@gmail.com", PhoneNumber = "09123456789", Signature = "test" };

        var result = await service.CreateCustomerAsync(model);

        result.Should().Be("Successfully Added!");

        context.CustomerList.Should().HaveCount(1);
    }

    [Fact]
    public async Task CreateCustomer_Null_ReturnsInvalid()
    {
        var context = GetDbContext();
        var service = new CustomerService(context);

        var result = await service.CreateCustomerAsync(null);

        result.Should().Be("No Customer Information.");
    }

    [Fact]
    public async Task GetCustomer_ReturnsCustomer_WhenFound()
    {
        var context = GetDbContext();
        var service = new CustomerService(context);

        var model = new CustomerModel { FirstName = "Test", LastName = "Account", Email = "testemail@gmail.com", PhoneNumber = "09123456789", Signature = "test" };
        context.CustomerList.Add(model);
        await context.SaveChangesAsync();
        
        var result = await service.GetCustomerByIdAsync(model.Id);

        result.Should().NotBeNull();
        result.Should().BeEquivalentTo(model);
    }

    [Fact]
    public async Task GetCustomer_ReturnsMessage_WhenNotFound()
    {
        var context = GetDbContext();
        var service = new CustomerService(context);
        var controller = new CustomerController(service);

        var result = await controller.GetCustomer(999);

        var notFoundResult = result as NotFoundResult;
        notFoundResult.Should().NotBeNull();
        notFoundResult!.StatusCode.Should().Be(404);
    }
}