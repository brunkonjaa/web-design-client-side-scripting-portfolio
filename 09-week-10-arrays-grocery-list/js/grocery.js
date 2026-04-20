// wait until page is ready
window.onload = function () {

    // take html parts
    var addBtn = document.getElementById("add-btn");
    var showBtn = document.getElementById("show-btn");
    var itemInput = document.getElementById("item-input");
    var list = document.getElementById("grocery-list");
    var listOutput = document.getElementById("list-output");

    // click = add item
    addBtn.onclick = addItem;

    // enter key also adds
    itemInput.onkeyup = function (event) {
        if (event.key == "Enter") addItem();
    };

    // click = show full list
    showBtn.onclick = showList;

    // main add function
    function addItem() {
        var text = itemInput.value.trim();
        if (text == "") return;

        // create li
        var li = document.createElement("li");

        // item text span
        var span = document.createElement("span");
        span.className = "item-text";
        span.textContent = text;

        // remove button
        var removeBtn = document.createElement("button");
        removeBtn.textContent = "X";
        removeBtn.className = "remove-btn";

        // remove item
        removeBtn.onclick = function () {
            list.removeChild(li);
        };

        // attach parts
        li.appendChild(span);
        li.appendChild(removeBtn);
        list.appendChild(li);

        // clean input
        itemInput.value = "";
        itemInput.focus();
    }

    // build and show text version of list
    function showList() {
        var items = document.querySelectorAll(".item-text");
        if (items.length == 0) {
            listOutput.textContent = "List is empty.";
            return;
        }

        var names = [];
        for (var i = 0; i < items.length; i++) {
            names.push(items[i].textContent);
        }

        listOutput.textContent = "Your full list: " + names.join(", ");
    }
};
