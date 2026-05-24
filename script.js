function showSearchPage()
{
    document.getElementById("loginPage").style.display = "none";

    document.getElementById("searchPage").style.display = "block";

    alert("Login Successful!");
}

function showDetailsPage()
{
    document.getElementById("searchPage").style.display = "none";

    document.getElementById("detailsPage").style.display = "block";
}

function showPaymentPage()
{
    document.getElementById("detailsPage").style.display = "none";

    document.getElementById("paymentPage").style.display = "block";
}

function orderSuccess()
{
    document.getElementById("successMessage").innerHTML =
    "Order Successful 🎉";
}