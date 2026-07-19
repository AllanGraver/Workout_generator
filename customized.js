'use strict';

// Get all workout arrays from app.js
var allExercises = [];
var warmupExercises = [];
var mainSessionExercises = [];
var coolDownExercises = [];
var customizedWorkout = [];

// Categorize exercises based on existing properties
function categorizeExercises() {
  // Combine all exercises
  var fullWorkouts = upperBody.concat(lowerBody.concat(totalBody.concat(core)));
  
  // Warmup: Low intensity, usually with cardio=true for Total body exercises that are Beginner level
  warmupExercises = fullWorkouts.filter(function(exercise) {
    return (exercise.level === 'Beginner' && exercise.cardio === true) || 
           (exercise.group === 'Total' && exercise.level === 'Beginner');
  });

  // Main Session: All intermediate and advanced exercises
  mainSessionExercises = fullWorkouts.filter(function(exercise) {
    return exercise.level === 'Intermediate' || exercise.level === 'Advanced';
  });

  // Cool Down: Low intensity, core and stretching exercises (Beginner level)
  coolDownExercises = fullWorkouts.filter(function(exercise) {
    return exercise.level === 'Beginner' && (exercise.group === 'core' || exercise.group === 'Total');
  });
}

// Filter exercises by equipment
function filterByEquipment(exercises, requiresEquipment) {
  return exercises.filter(function(exercise) {
    return exercise.equipment === requiresEquipment;
  });
}

// Create checkbox options for each category
function populateExerciseOptions() {
  categorizeExercises();

  var warmupContainer = document.getElementById('warmupOptions');
  var mainSessionContainer = document.getElementById('mainSessionOptions');
  var coolDownContainer = document.getElementById('coolDownOptions');

  // Listen for equipment change
  var equipmentInputs = document.getElementsByName('equipment');
  for (var i = 0; i < equipmentInputs.length; i++) {
    equipmentInputs[i].addEventListener('change', function() {
      updateExerciseOptions();
    });
  }

  // Initial population
  updateExerciseOptions();
}

function updateExerciseOptions() {
  var equipmentInputs = document.getElementsByName('equipment');
  var requiresEquipment = false;
  
  for (var i = 0; i < equipmentInputs.length; i++) {
    if (equipmentInputs[i].checked && equipmentInputs[i].value === 'true') {
      requiresEquipment = true;
    }
  }

  var warmupFiltered = filterByEquipment(warmupExercises, requiresEquipment);
  var mainSessionFiltered = filterByEquipment(mainSessionExercises, requiresEquipment);
  var coolDownFiltered = filterByEquipment(coolDownExercises, requiresEquipment);

  var warmupContainer = document.getElementById('warmupOptions');
  var mainSessionContainer = document.getElementById('mainSessionOptions');
  var coolDownContainer = document.getElementById('coolDownOptions');

  warmupContainer.innerHTML = '';
  mainSessionContainer.innerHTML = '';
  coolDownContainer.innerHTML = '';

  // Populate Warmup
  warmupFiltered.forEach(function(exercise, index) {
    var label = document.createElement('label');
    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.name = 'warmup';
    checkbox.value = index;
    checkbox.dataset.exercise = JSON.stringify(exercise);
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(' ' + exercise.name));
    label.appendChild(document.createElement('br'));
    warmupContainer.appendChild(label);
  });

  // Populate Main Session
  mainSessionFiltered.forEach(function(exercise, index) {
    var label = document.createElement('label');
    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.name = 'mainSession';
    checkbox.value = index;
    checkbox.dataset.exercise = JSON.stringify(exercise);
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(' ' + exercise.name));
    label.appendChild(document.createElement('br'));
    mainSessionContainer.appendChild(label);
  });

  // Populate Cool Down
  coolDownFiltered.forEach(function(exercise, index) {
    var label = document.createElement('label');
    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.name = 'coolDown';
    checkbox.value = index;
    checkbox.dataset.exercise = JSON.stringify(exercise);
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(' ' + exercise.name));
    label.appendChild(document.createElement('br'));
    coolDownContainer.appendChild(label);
  });
}

function getCustomizedWorkout(event) {
  event.preventDefault();

  customizedWorkout = [];

  // Get workout length
  var workoutLength = document.getElementsByName('length');
  var length = '';
  for (var i = 0; i < workoutLength.length; i++) {
    if (workoutLength[i].checked) {
      length = workoutLength[i].value;
    }
  }

  // Get selected warmup exercises
  var warmupCheckboxes = document.querySelectorAll('input[name="warmup"]:checked');
  warmupCheckboxes.forEach(function(checkbox) {
    customizedWorkout.push(JSON.parse(checkbox.dataset.exercise));
  });

  // Get selected main session exercises
  var mainSessionCheckboxes = document.querySelectorAll('input[name="mainSession"]:checked');
  mainSessionCheckboxes.forEach(function(checkbox) {
    customizedWorkout.push(JSON.parse(checkbox.dataset.exercise));
  });

  // Get selected cool down exercises
  var coolDownCheckboxes = document.querySelectorAll('input[name="coolDown"]:checked');
  coolDownCheckboxes.forEach(function(checkbox) {
    customizedWorkout.push(JSON.parse(checkbox.dataset.exercise));
  });

  // Validate selections
  if (warmupCheckboxes.length === 0 || mainSessionCheckboxes.length === 0 || coolDownCheckboxes.length === 0) {
    alert('Please select at least one exercise from each category!');
    return;
  }

  // Get equipment
  var equipmentInputs = document.getElementsByName('equipment');
  var equipment = false;
  for (var i = 0; i < equipmentInputs.length; i++) {
    if (equipmentInputs[i].checked) {
      equipment = equipmentInputs[i].value === 'true';
    }
  }

  // Create customized user object
  var customizedUser = {
    name: '',
    age: '',
    level: '',
    length: length,
    type: 'Customized',
    goal: '',
    equipment: equipment
  };

  localStorage.setItem('userData', JSON.stringify(customizedUser));
  localStorage.setItem('workoutData', JSON.stringify(customizedWorkout));
  window.location = 'result.html';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  populateExerciseOptions();
  var form = document.getElementById('customizedForm');
  form.addEventListener('submit', getCustomizedWorkout);
});
