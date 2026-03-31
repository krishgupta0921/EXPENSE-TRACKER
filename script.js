createTableFromJSON();
getTotalExpense();

function showExpenseModal() {
    $("#addexpensemodal").modal("show");
}

function saveExpense() {
    event.preventDefault();

    $("#addexpensemodal").modal("hide");

    var dataArr = $("#addexpenseform").serializeArray();
    var taskObject = {};
    var storageObjectArr = [];
    var storageObject = localStorage.getItem("Expense Storage");

    for (var i in dataArr) {
        taskObject[dataArr[i].name] = dataArr[i].value;
    }

    if (storageObject) {
        storageObjectArr = JSON.parse(storageObject);
    }

    storageObjectArr.push(taskObject);

    localStorage.setItem("Expense Storage", JSON.stringify(storageObjectArr));

    createTableFromJSON();
    getTotalExpense();

    $("#addexpenseform").trigger("reset");
}

function createTableFromJSON() {
    var storageObject = localStorage.getItem("Expense Storage");
    var storageObjectArr = JSON.parse(storageObject);
    var html = '';

    if (storageObjectArr && storageObjectArr.length > 0) {
        for (let i in storageObjectArr) {
            var date = new Date(storageObjectArr[i]['date']);
            date = date.toISOString().split('T')[0];

            html += '<tr>' +
                '<td>' + (parseInt(i) + 1) + '</td>' +
                '<td>' + storageObjectArr[i]['description'] + '</td>' +
                '<td>' + date + '</td>' +
                '<td>' + storageObjectArr[i]['spentAmount'] + '</td>' +
                '</tr>';
        }
    } else {
        html = '<tr><td colspan="4">No data added yet</td></tr>';
    }

    $("#expenseTableBody").html(html);
}

function getTotalExpense() {
    var storageObject = localStorage.getItem("Expense Storage");
    var storageObjectArr = JSON.parse(storageObject);
    var spent = 0;

    if (storageObjectArr && storageObjectArr.length > 0) {
        for (let i in storageObjectArr) {
            spent += parseInt(storageObjectArr[i]['spentAmount']);
        }
    }

    $("#totalSpent").html(spent);
}
function clearHistory() {
    if (confirm("Are you sure you want to delete all expenses?")) {
        localStorage.removeItem("Expense Storage");
        createTableFromJSON();
        getTotalExpense();
    }
}