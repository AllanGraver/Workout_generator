'use strict';

var randomWorkout = [];
var generatedWorkout = [];
var workoutOptions = [];
var message10Min = 'Complete each exercise listed below to finish one circuit. Rest as little as necessary, then start the next circuit. Do three total circuits to finish!';
var message20Min = 'Complete each exercise listed below to finish one circuit. Rest as little as necessary, then start the next circuit. Do three total circuits to finish!';
var message30Min = 'Complete each exercise listed below to finish one circuit. Rest as little as necessary, then start the next circuit. Do six total circuits to finish!';
var message40Min = 'Complete each exercise listed below to finish one circuit. Rest as little as necessary, then start the next circuit. Do six total circuits to finish!';
var workoutId = ['workoutResults1', 'workoutResults2', 'workoutResults3', 'workoutResults4', 'workoutResults5', 'workoutResults6'];
var resultsPage = [];
var user = {
  name : '', age : '',level : '', length : '', type : '', goal : '', equipment : ''
};

function MakeWorkout(name, type, level, equipment, cardio, group, img, descr){
  this.name = name;
  this.type = type;
  this.level = level;
  this.equipment = equipment;
  this.cardio = cardio;
  this.group = group;
  this.img = img;
  this.descr = descr;
};

//Upper body - chest
var kneelPushup = new MakeWorkout('Kneeling Push-up', 'Upper', 'Beginner', false, false, 'chest', 'https://www.youtube.com/embed/wc-W05Gi9hU', 'A scaled version of the normal push-up that works pr[...]
var regPushup = new MakeWorkout('Regular Push-up', 'Upper', 'Intermediate', false, false, 'chest', 'https://www.youtube.com/embed/v9LABVJzv8A', 'A classic calisthenic exercise that works the chest[...]
var diamondPushup = new MakeWorkout('Diamond Push-up', 'Upper', 'Advanced', false, false, 'chest', 'https://www.youtube.com/embed/SwoNNo4W1OU', 'A more challenging version of the push-up that work[...]
var benchPress = new MakeWorkout('Bench Press', 'Upper', 'Beginner', true, false, 'chest', 'https://www.youtube.com/embed/wzq57DB5Ppg', 'Increases upper-body pushing strength, explosiveness, and m[...]
var flys = new MakeWorkout('Standing Flys', 'Upper', 'Intermediate', true, false, 'chest', 'https://www.youtube.com/embed/iA2UnDfRMOw', 'Focus on isolating the chest muscles by bringing weights in[...]
var weightedPushup = new MakeWorkout('Weighted Push-up', 'Upper', 'Advanced', true, false, 'chest', 'https://www.youtube.com/embed/22I56NRZ3cc', 'Make push-ups even more challenging by adding weig[...]
var closeGripBench = new MakeWorkout('Close Grip Bench Press', 'Upper', 'Advanced', true, false, 'chest', 'https://www.youtube.com/embed/J2tcpxNCuPY', 'Bring your hands in to establish a narrow gr[...]
var oneLegPushup = new MakeWorkout('Single Leg Pushup', 'Upper', 'Intermediate', false, false, 'chest','https://www.youtube.com/embed/sEP82yp3vjo', 'Normal pushup position, except on alternating p[...]
var inclineBench = new MakeWorkout('Incline Bench Press', 'Upper', 'Intermediate', true, false, 'chest','https://www.youtube.com/embed/oe7N2GUzHIw', 'Lay on a bench angled at 30-45 deg. Push up du[...]
var declineBench = new MakeWorkout('Decline Bench Press', 'Upper', 'Advanced', true, false, 'chest','https://www.youtube.com/embed/Kxt_5D2Rpgg', 'From a decline position, push the dumbbells or a b[...]
var shufflePushup = new MakeWorkout('Alternating Shuffle Pushup', 'Upper', 'Advanced', false, false, 'chest','https://www.youtube.com/embed/mbka9fCaS1U', 'Do a standard push up, then at the top po[...]

// Upper body - shoulder/arms
var shoulderTaps = new MakeWorkout('Shoulder Taps', 'Upper', 'Beginner', false, false, 'shoulders_arms', 'https://www.youtube.com/embed/gWHQpMUd7vw', 'Works the deltoids, triceps, and core by forc[...]
var superman = new MakeWorkout('Supermans', 'Upper', 'Intermediate', false, false, 'shoulders_arms', 'https://www.youtube.com/embed/67rgxYNKbZY', 'Simultaneously lift your arms, legs, and chest, a[...]
var dips = new MakeWorkout('Dips', 'Upper', 'Intermediate', false, false, 'shoulders_arms', 'https://www.youtube.com/embed/vhXqTx7JYSs', 'Dips work your shoulders, arms, and chest, and can be done[...]
var handstand = new MakeWorkout('Handstand Push-up', 'Upper', 'Advanced', false, false, 'shoulders_arms', 'https://www.youtube.com/embed/hvoQiF0kBI8', 'A very difficult gymnastics and strength mov[...]
var curls = new MakeWorkout('Curls', 'Upper', 'Beginner', true, false, 'shoulders_arms', 'https://www.youtube.com/embed/av7-8igSXTs', 'Increase arm strength by doing curls with a barbell or dumbbe[...]
var shoulderPress = new MakeWorkout('Shoulder Press', 'Upper', 'Intermediate', true, false, 'shoulders_arms', 'https://www.youtube.com/embed/xe19t2_6yis', 'Can be performed either seated or standi[...]
var pullup = new MakeWorkout('Pull-ups', 'Upper', 'Advanced', true, false, 'shoulders_arms', 'https://www.youtube.com/embed/aAggnpPyR6E', 'A compound upper-body exercise with palms facing forward [...]
var triPushdown = new MakeWorkout('Triceps Push Down', 'Upper', 'Beginner', true, false, 'shoulders_arms','https://www.youtube.com/embed/zYdzpuxpQqg', 'Start with your torso straight, and bring th[...]
var inclineCurl = new MakeWorkout('Incline Dumbell Curl', 'Upper', 'Intermediate', true, false, 'shoulders_arms','https://www.youtube.com/embed/34gKm21dfuE','Rest your arms on a bench angled at 45[...]
var crossHammerCurl = new MakeWorkout('Cross Body Hammer Curl', 'Upper', 'Advanced', true, false, 'shoulders_arms','https://www.youtube.com/embed/BBKddrjlxWw', 'Keep your palms facing in and witho[...]
var overheadPress = new MakeWorkout('Overhead Press', 'Upper', 'Beginner', false, false, 'shoulders_arms','https://www.youtube.com/embed/YPVFUjApHjM', 'Press arms upward until fully extended.  Be [...]
var singleArmResistCurl = new MakeWorkout('Single Arm Resisted Curl', 'Upper', 'Beginner', false, false, 'shoulders_arms', 'https://www.youtube.com/embed/PwBOPb13BfE', 'Place your left hand over y[...]
var elevatedPikePushup = new MakeWorkout('Feet Elevated Pike Pushup', 'Upper', 'Advanced', false, false, 'shoulders_arms','https://www.youtube.com/embed/pel8eS42Lxc','Get into pushup position and [...]
var crabWalk = new MakeWorkout('Crab Walk', 'Upper', 'Intermediate', false, false, 'shoulders_arms', 'https://www.youtube.com/embed/luOfiPHbQyc', 'Sit on the floor and plant your hands under your [...]

//Lower body - glutes
var gluteBridge = new MakeWorkout('Glute Bridge', 'Lower', 'Beginner', false, false, 'glutes', 'https://www.youtube.com/embed/N48d7sm8dbU', 'Strengthens the glutes, and increases glute activation [...]
var donkeykickbacks = new MakeWorkout('Donkey Kickbacks', 'Lower', 'Intermediate', false, false, 'glutes', 'https://www.youtube.com/embed/SJ1Xuz9D-ZQ', 'Targets each glute, and forced you to stabi[...]
var calfRaise = new MakeWorkout('Calf Raises', 'Lower', 'Beginner', false, false, 'glutes', 'https://www.youtube.com/embed/UV8gOrHmuKc', 'This builds muscle and tones the calves by lifting as high[...]
var airSquat = new MakeWorkout('Air Squats', 'Lower', 'Beginner', false, false, 'glutes', 'https://www.youtube.com/embed/C_VtOYc6j5c', 'A classic athletic exercise that works most of the lower bod[...]
var deadlift = new MakeWorkout('Single-leg Deadlifts', 'Lower', 'Advanced', false, false, 'glutes', 'https://www.youtube.com/embed/HtHxnWmMgzM', 'A great move that develops balance, as well as ham[...]
var gobletSquat = new MakeWorkout('Goblet Squats', 'Lower', 'Beginner', true, false, 'glutes', 'https://www.youtube.com/embed/lyvMNn9e2d4', 'Another variation of the squat that works most of the l[...]
var suitcaseDeadlift = new MakeWorkout('Suitcase Deadlifts', 'Lower', 'Intermediate', true, false, 'glutes', 'https://www.youtube.com/embed/0WPVOzTwCi4', 'A great move that works the hamstrings an[...]
var hamstringDrop = new MakeWorkout('Hamstring Drop', 'Lower', 'Advanced', false, false, 'glutes', 'https://www.youtube.com/embed/pncd_eGzQ7U', 'A glute and hamstring workout that also tests your [...]
var plankLegRaises = new MakeWorkout('Elbow Plank Leg Raises', 'Lower', 'Intermediate', false, false, 'https://www.youtube.com/embed/Akf3IP0H9fA', 'A glute and leg workout that has the benefit of [...]
var squatCalfRaise = new MakeWorkout('Squat Hold Calf Raises', 'Lower', 'Beginner', false, false, 'glutes', 'https://www.youtube.com/embed/wYoE11arXIw', 'Full leg workout that specifically targets[...]
var sideKick = new MakeWorkout('Side Kick with Bent Knee', 'Lower', 'Intermediate', false, false, 'https://www.youtube.com/embed/9hKsATwrmzY', 'A glute workout that also targets your hip flexors a[...]
var goodMorning = new MakeWorkout('Good Mornings', 'Lower', 'Intermediate', true, false, 'glutes', 'https://www.youtube.com/embed/XzD1_jz0si4', 'This workout targets your hamstrings, glutes, and l[...]
var splitSquat = new MakeWorkout('Split Squat', 'Lower', 'Advanced', true, false, 'glutes', 'https://www.youtube.com/embed/6wIId6pQzHw', 'A tough single-leg move that will add size to your legs an[...]

//Lower body - quad
var lunge = new MakeWorkout('Lunge', 'Lower', 'Beginner', false, false, 'quads', 'https://www.youtube.com/embed/UpyDdQjBTa0', 'Single-leg exercise that works the quadriceps, but also works the glu[...]
var boxJump = new MakeWorkout('Box Jump', 'Lower', 'Intermediate', false, true, 'quads', 'https://www.youtube.com/embed/52r_Ul5k03g', 'Great for improving athleticism and muscle that can become a [...]
var jumpLunge = new MakeWorkout('Jumping Lunges', 'Lower', 'Intermediate', false, true, 'quads', 'https://www.youtube.com/embed/Kq5lZ4o26Ho', 'Bring lunges to the next level by explosively jumping[...]
var pistol = new MakeWorkout('Pistol Squat', 'Lower', 'Advanced', false, false, 'quads', 'https://www.youtube.com/embed/qDcniqddTeE', 'This advanced move requires flexibility, strength, balance, a[...]
var weightedLunge = new MakeWorkout('Weighted Lunge', 'Lower', 'Beginner', true, false, 'quads', 'https://www.youtube.com/embed/UpyDdQjBTa0', 'Single-leg exercise that works the quadriceps, but al[...]
var weightedSideLunge = new MakeWorkout('Weighted Side Lunges', 'Lower', 'Intermediate', true, false, 'quads', 'https://www.youtube.com/embed/qDcniqddTeE', 'Works the quads, glutes, adductors, and[...]
var weightedJumpLunge = new MakeWorkout('Weighted Jumping Lunge', 'Lower', 'Advanced', true, true, 'quads', 'https://www.youtube.com/embed/EmCJp5fLec8', 'Explode out of each lunge by jumping and s[...]
var bounds = new MakeWorkout('Straight Leg Bounds', 'Lower', 'Beginner', false, true, 'quads', 'https://www.youtube.com/embed/NYH6L2doDm4', 'Leg exercise that works the quadriceps and has the bene[...]
var jumpSquats = new MakeWorkout('Jump Squats', 'Lower', 'Intermediate', false, true, 'quads', 'https://www.youtube.com/embed/bv7as8mDXLQ', 'Full leg exercise that mainly targets the quadriceps an[...]
var reversePlankKick = new MakeWorkout('Reverse Plank Kicks', 'Lower', 'Advanced', false, false, 'quads', 'https://www.youtube.com/embed/3eIPmCV_1HM', 'A full body exercise that targets your quadr[...]
var singleLegSquat = new MakeWorkout('Single Leg Squats', 'Lower', 'Intermediate', true, false, 'quads', 'https://www.youtube.com/embed/plHQfHhzW0M', 'Single-leg exercise that targets all leg musc[...]

//Core
var crunch = new MakeWorkout('Crunches', 'Core', 'Beginner', false, false, 'core', 'https://www.youtube.com/embed/HiRsmHH7psA', 'A beginner exercise that helps strengthen the core.');
var legRaise = new MakeWorkout('Leg Raises', 'Core', 'Intermediate', false, false, 'core', 'https://www.youtube.com/embed/_OQaO65Vdzs', 'This exercise targets the abdominals and hip flexors, and w[...]
var plank = new MakeWorkout('Plank', 'Core', 'Intermediate', false, false, 'core', 'https://www.youtube.com/embed/pSHjTRCQxIw', 'This static exercise works just about every muscle in the body, and[...]
var vUp = new MakeWorkout('V-ups', 'Core', 'Advanced', false, false, 'core', 'https://www.youtube.com/embed/-JIwvMSk4vo', 'Keep your legs straight and bring your upper body off of the floor to try[...]
var russianTwist = new MakeWorkout('Russian Twist', 'Core', 'Advanced', false, false, 'core', 'https://www.youtube.com/embed/l2XsG9W5rYo', 'This exercise strengthens the obliques, and can be perfo[...]
var plank3pt = new MakeWorkout('3 point Plank', 'Core', 'Intermediate', false, false, 'core','https://www.youtube.com/embed/1jZDOKr9NjE', 'Start in a plank position with your body in a straight li[...]
var deadBug = new MakeWorkout('Dead Bug', 'Core', 'Advanced', false, false, 'core', 'https://www.youtube.com/embed/mKUvoquc54Y', 'Lie on your back and bend your hips and knees to a 90-degree angle[...]
var hangingLegRaise = new MakeWorkout('Hanging Leg Raise', 'Core', 'Advanced', true, false, 'core', 'https://www.youtube.com/embed/uaxEVt2z4CE', 'With your legs completely straight the entire time[...]
var cableCrunch = new MakeWorkout('Cable Crunch', 'Core', 'Intermediate', true, false, 'core', 'https://www.youtube.com/embed/W-frrCtNmic', 'Keeping your weight on your knees and shins, let the ca[...]
var seatedBarbellTwist = new MakeWorkout('Seated Barbell Twist', 'Core', 'Advanced', true, false, 'core', 'https://www.youtube.com/embed/pXmaiD4NIdg', 'Place weight on your shoulders, keeping your[...]
var declineCrunch = new MakeWorkout('Decline Crunch', 'Core', 'Beginner', false, false, 'core','https://www.youtube.com/embed/g6Q81FYhRf0','Place your hands on either side of your head, without lo[...]
var dumbbellSideBend = new MakeWorkout('Dumbbell Side Bend', 'Core', 'Intermediate', true, false, 'core', 'https://www.youtube.com/embed/als3uIJaa8Q', 'Keeping your back straight and your eyes fac[...]

//Total body
var jumpingJack = new MakeWorkout('Jumping Jack', 'Total', 'Beginner', false, true, 'Total', 'https://www.youtube.com/embed/gG2Z1siSvkk', 'A classic performed by jumping from a position with legs [...]
var bearcrawl = new MakeWorkout('Bear Crawl', 'Total', 'Beginner', false, true, 'Total', 'https://www.youtube.com/embed/bfT5TaRFKQw', 'Increase your heart rate and stabilize your core by doing th[...]
var mountainClimber = new MakeWorkout('Mountain Climber', 'Total', 'Intermediate', false, true, 'Total', 'https://www.youtube.com/embed/w2iTOneGPdU', 'A great total body exercise that heavily uti[...]
var spidermanPushup = new MakeWorkout('Spiderman Push-up', 'Total', 'Advanced', false, false, 'Total', 'https://www.youtube.com/embed/hWVf7gt5dQ8', 'An advanced version of the push-up that will w[...]
var burpee = new MakeWorkout('Burpee', 'Total', 'Advanced', false, true, 'Total', 'https://www.youtube.com/embed/E-Oc0zjeqWo?list=PLQSMS0J6JbrKdSOSbyJXaQ_zN_HSSp7zZ', 'A great total body exercise[...]
var kbellSwing = new MakeWorkout('KettleBell Swings', 'Total', 'Beginner', true, true, 'Total', 'https://www.youtube.com/embed/OPcG_thX6Dc', 'Develops power in your hamstrings, glutes, core, and [...]
var thrusters = new MakeWorkout('Thrusters', 'Total', 'Intermediate', true, true, 'Total', 'https://www.youtube.com/embed/M5gEwLTtWbg', 'Combines a front squat with an overhead press. A great com[...]
var snatch = new MakeWorkout('Single-arm Snatch', 'Total', 'Advanced', true, false, 'Total', 'https://www.youtube.com/embed/R0mhHuVrLHA', 'An advanced exercise that requires one fluid movement to[...]
var halo = new MakeWorkout('Halo', 'Total', 'Intermediate', true, false, 'Total', 'https://www.youtube.com/embed/Zy6bgAxPeks', 'While holding onto a kettlebell with both hands move it around your[...]
var spiderWalk = new MakeWorkout('Spider Walk', 'Total', 'Beginner', false, false, 'Total', 'https://www.youtube.com/embed/TVQj8cc9ePA', 'Walk froward while in raised push up position.');
var lungWOP = new MakeWorkout('Lunge with overhead press', 'Total', 'Advanced', true, false, 'Total', 'https://www.youtube.com/embed/E5_YxmOyjiE', 'Hold weights at your sholders then go into a lu[...]
var renegade = new MakeWorkout('Renegade Row', 'Total', 'Advanced', true, false, 'Total', 'https://www.youtube.com/embed/PJpTBj4ilZw', 'While in raised push up position lift weights.');
var figure8 = new MakeWorkout('Figure Eight', 'Total', 'Intermediate', true, false, 'Total', 'https://www.youtube.com/embed/xpHWMC2_e3c', 'Move kettlebell between legs in figure eight alternating[...]
var backCross = new MakeWorkout('Back bow crossover', 'Total', 'Beginner', false, false, 'Total', 'https://www.youtube.com/embed/JBJmsE6xGsA', 'While facing the floor, raise legs and arms moving [...]

var upperBody = [regPushup, kneelPushup, diamondPushup, shoulderTaps, dips, handstand, superman, benchPress, flys, weightedPushup, curls, shoulderPress, pullup, crabWalk, elevatedPikePushup, sing[...]
var lowerBody = [gluteBridge, airSquat, deadlift, lunge, boxJump, pistol, jumpLunge, calfRaise, donkeykickbacks, gobletSquat, suitcaseDeadlift, splitSquat, weightedLunge, weightedSideLunge, weigh[...]
var totalBody = [burpee, bearcrawl, jumpingJack, mountainClimber, spidermanPushup, kbellSwing, thrusters, snatch, halo, spiderWalk, lungWOP, renegade, figure8, backCross, plank, oneLegPushup, vUp[...]
var core = [crunch, russianTwist, vUp, legRaise, plank, plank3pt, deadBug, hangingLegRaise, cableCrunch, seatedBarbellTwist, declineCrunch, dumbbellSideBend];

function pickUpperBody(){
  pickChest();
  pickShouldersArms();
  pickCore();
};

function pickLowerBody(){
  pickGlutes();
  pickQuads();
  pickCore();
};

function pickTotalBody(){
  for (var i = 0; i < 3; i++){
    if (workoutOptions.length > 1){
      var randoNum = Math.floor(Math.random() * workoutOptions.length);
      generatedWorkout.push(workoutOptions[randoNum]);
    }else{
      generatedWorkout.push(workoutOptions[0]);
    }
  }
};

function pickCore() {
  var randoNum = Math.floor(Math.random() * core.length);
  generatedWorkout.push(core[randoNum]);
};

function pickShouldersArms() {
  for (var i = 0; i < 1; i++){
    var randoNum = Math.floor(Math.random() * workoutOptions.length);
    if (workoutOptions[randoNum].group === 'shoulders_arms'){
      generatedWorkout.push(workoutOptions[randoNum]);
    }else {
      i--;
    }
  }
};

function pickChest() {
  for (var i = 0; i < 1; i++){
    var randoNum = Math.floor(Math.random() * workoutOptions.length);

    if (workoutOptions[randoNum].group === 'chest'){
      generatedWorkout.push(workoutOptions[randoNum]);
    }else {
      i--;
    }
  }
};

function pickGlutes() {
  for (var i = 0; i < 1; i++){
    var randoNum = Math.floor(Math.random() * workoutOptions.length);
    if (workoutOptions[randoNum].group === 'glutes'){
      generatedWorkout.push(workoutOptions[randoNum]);
    }else {
      i--;
    }
  }
};

function pickQuads() {
  for (var i = 0; i < 1; i++){
    var randoNum = Math.floor(Math.random() * workoutOptions.length);
    if (workoutOptions[randoNum].group === 'quads'){
      generatedWorkout.push(workoutOptions[randoNum]);
    }else {
      i--;
    }
  }
};

function filterWorkouts(user, typeArray){
  var newWorkouts = typeArray;
  if (user.equipment === true){
    newWorkouts = typeArray.filter(function(typeArray){
      return typeArray.equipment === true;
    });
  }
  else {
    newWorkouts = typeArray.filter(function(typeArray){
      return typeArray.equipment === false;
    });
  }

  if (user.level === 'Beginner'){
    newWorkouts = newWorkouts.filter(function(newWorkouts){
      return newWorkouts.level === 'Beginner';
    });
  }else if (user.level === 'Intermediate') {
    newWorkouts = newWorkouts.filter(function(newWorkouts){
      return newWorkouts.level === 'Intermediate';
    });
  }else {
    newWorkouts = newWorkouts.filter(function(newWorkouts){
      return newWorkouts.level === 'Advanced';
    });
  }
  return newWorkouts;
};

function genUserWorkout(){

  if (user.type === 'Upper'){
    workoutOptions = filterWorkouts(user, upperBody);
  } else if (user.type === 'Lower') {
    workoutOptions = filterWorkouts(user, lowerBody);
  } else {
    workoutOptions = filterWorkouts(user, totalBody);
  }

  if (user.length === '10min' || user.length === '30min') {
    if (user.type === 'Upper') {
      pickUpperBody();
    } else if (user.type === 'Lower') {
      pickLowerBody();
    } else {
      pickTotalBody();
    }
  }
  else if (user.length === '20min' || user.length === '40min' ) {
    if (user.type === 'Upper') {
      pickUpperBody();
      pickUpperBody();
    } else if (user.type === 'Lower') {
      pickLowerBody();
      pickLowerBody();
    } else {
      pickTotalBody();
      pickTotalBody();
    }
  }
  localStorage.setItem('workoutData', JSON.stringify(generatedWorkout));
};

function getFormData (event) {
  event.preventDefault();
  var name = document.getElementsByName('name')[0].value;
  user.name = name; //somehow this got deleted?
  var age = document.getElementsByName('age')[0].value;
  user.age = age;
  var fitnessLevel = document.getElementsByName('level');
  for (var i = 0; i < fitnessLevel.length; i++){
    if (fitnessLevel[i].checked){
      user.level = fitnessLevel[i].value;
    }
  }

  var workoutLength = document.getElementsByName('length');
  for (var i = 0; i < workoutLength.length; i++){
    if (workoutLength[i].checked){
      user.length = workoutLength[i].value;
    }
  }

  var workoutType = document.getElementsByName('type');
  for (var i = 0; i < workoutType.length; i++){
    if (workoutType[i].checked){
      user.type = workoutType[i].value;
    }
  }

  var goals = document.getElementsByName('goal');
  for (var i = 0; i < goals.length; i++){
    if (goals[i].checked){
      user.goal = goals[i].value;
    }
  }

  var equipment = document.getElementsByName('equipment');

  if (equipment[0].checked){
    user.equipment = true;
  }else{
    user.equipment = false;
  }
  localStorage.setItem('userData', JSON.stringify(user));
  genUserWorkout();
  window.location = 'result.html';
}

document.getElementById('clickMe');
document.addEventListener('submit', getFormData);

function createWorkoutPage() {
  resultsPage = JSON.parse(localStorage.getItem('workoutData'));
  user = JSON.parse(localStorage.getItem('userData'));
  workoutInstructions();
  bringName();
  for(var i = 0; i < resultsPage.length; i++){
    var workoutContainer = document.getElementById('workoutResults');
    var vidContainer = document.createElement('div');
    vidContainer.setAttribute('class', 'workoutFrame');
    vidContainer.setAttribute('id', workoutId[i]);
    var video = document.createElement('iframe');
    video.setAttribute('class', 'iframeSizing');
    video.src = resultsPage[i].img;
    workoutContainer.appendChild(vidContainer);
    vidContainer.appendChild(video);
  }
  for(var i = 0; i < resultsPage.length; i++){
    var workoutContainer = document.getElementById(workoutId[i]);
    var exerciseTitle = document.createElement('p');
    exerciseTitle.setAttribute('class', 'extitle');
    exerciseTitle.innerHTML = resultsPage[i].name;
    workoutContainer.appendChild(exerciseTitle);
    var iframeDesc = document.createElement('p');
    iframeDesc.setAttribute('class', 'description');
    iframeDesc.innerHTML = resultsPage[i].descr;
    workoutContainer.appendChild(iframeDesc);
  }
  for(var i = 0; i < resultsPage.length; i++){
    var outlineBox = document.getElementById('resultsTitle');
    var outline = document.createElement('div');
    outline.setAttribute('id', 'exerciseList');
    if (resultsPage[i].name !== 'Plank' || resultsPage[i].name !== 'Crab Walk' || resultsPage[i].name !== '3 Point Plank') {
      outline.innerHTML = resultsPage[i].name + ' for 8-12 reps';
      outlineBox.appendChild(outline);
    }else {
      outline.innerHTML = resultsPage[i].name + ' for 30 to 60 secs';
      outlineBox.appendChild(outline);
    }
  }
};

function workoutInstructions() {
  if (!user) {
    var instructionsContainer = document.getElementById('instructions');
    var instructions = document.createElement('p');
    instructions.innerHTML = message40Min;
    instructionsContainer.appendChild(instructions);
  }else{
    if(user.length === '10min') {
      var instructionsContainer = document.getElementById('instructions');
      var instructions = document.createElement('p');
      instructions.innerHTML = message10Min;
      instructionsContainer.appendChild(instructions);
    }else if(user.length === '20min') {
      var instructionsContainer = document.getElementById('instructions');
      var instructions = document.createElement('p');
      instructions.innerHTML = message20Min;
      instructionsContainer.appendChild(instructions);
    }else if(user.length === '30min') {
      var instructionsContainer = document.getElementById('instructions');
      var instructions = document.createElement('p');
      instructions.innerHTML = message30Min;
      instructionsContainer.appendChild(instructions);
    }else if (user.length === '40min') {
      var instructionsContainer = document.getElementById('instructions');
      var instructions = document.createElement('p');
      instructions.innerHTML = message40Min;
      instructionsContainer.appendChild(instructions);
    }
  }
};

function bringName() {
  var getName = document.getElementById('showName');
  var appendName = document.createElement('p');
  if (user){
    appendName.innerText = 'Hey ' + user.name + ', let\'s get this workout started!';
  }else {
    appendName.innerText = 'Hey Bro, let\'s get this workout started!';
  }
  getName.appendChild(appendName);
};

function randomizedWorkout(){
  randomWorkout = [];
  localStorage.removeItem('userData');
  var fullWorkouts = upperBody.concat(lowerBody.concat(totalBody.concat(core)));
  var temp = [];
  for (var i = 0; i < 6; i++){
    var rando = Math.floor(Math.random() * fullWorkouts.length);
    if (!temp.includes(rando)){
      randomWorkout.push(fullWorkouts[rando]);
      temp.push(rando);
    }else {
      i--;
    }
  }
  return randomWorkout;
};
