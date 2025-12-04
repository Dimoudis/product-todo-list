// fishing user input 
const input = document.getElementById('todo-input');
// fishing add-button element
const addButton = document.getElementById('add-button');

// fishing todo-list (ul) element 
const list = document.getElementById('todo-list');

// add button
addButton.addEventListener('click', () => {
  const text = input.value.trim(); // 'text' without extra spaces
  if (text === '') return;         // if it's empty, we stop

  const li = document.createElement('li'); // create a new li
  li.textContent = text;                   // it puts the text in li

  // create del-button for every new li in ul
  const deleteBtn = document.createElement('button');
  // gives content to every button
  deleteBtn.textContent = '❌';
  // gives style 
  deleteBtn.style.marginLeft = '10px';
  deleteBtn.addEventListener('click', () => {
      li.remove(); // remove li from list
      console.log('Deleted:', text);
  });
  
  // puts deleteBtn in li
  li.appendChild(deleteBtn);
  // puts new li with the button in ul
  list.appendChild(li);
  console.log('Added:', text);

  input.value = ''; // clear input
});

// delete button
// fishing delete-button element
const deleteButton = document.getElementById('delete-button');

const deleteFirstProduct = () => { // create arrow function 
    const firstLi = list.querySelector('li'); // save the first li element
    if (firstLi) {  // if exists
      const deletedText = firstLi.firstChild.textContent; //take text
      firstLi.remove(); // remove it
      console.log('Deleted:', deletedText);
    }
};

deleteButton.addEventListener('click', deleteFirstProduct);