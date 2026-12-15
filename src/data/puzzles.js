/**
 * puzzles.js
 * The quest's puzzle content: story text, starter code, and how each
 * puzzle is checked. Two shapes:
 *   - type 'code': a Monaco/Pyodide puzzle. `checker` is null when there
 *     is nothing to automatically verify (the student just reads the
 *     output and moves on).
 *   - type 'gate': a plain text-box puzzle with no Python involved
 *     (the final coordinate and true-name steps).
 *   - type 'ending': the closing screen, no interaction.
 *
 * checker.match is 'exact' (whole trimmed output must equal
 * expectedOutput) or 'contains' (expectedOutput must appear somewhere
 * in the output - used for puzzle 13, whose output varies run to run).
 *
 * @typedef {Object} Checker
 * @property {'exact'|'contains'} match
 * @property {string} expectedOutput
 * @property {string} successMessage
 * @property {string} failureMessage
 */

export const PUZZLES = [
  {
    id: 'puzzle-1',
    type: 'code',
    number: '1',
    title: 'Starting your adventure',
    story: 'All Quests have to start somewhere, and yours begins here.',
    objective:
      'Create a variable and assign it the value shown in the comments, then print it to the screen.',
    starterCode: `# cut and paste the following line (without the comment # mark) and assign it to a variable. You then need to print that variable to the screen. NOTHING ELSE.
#Ye Quest begins here...


# print out just that variable on the line below and run the code.
`,
    checker: {
      match: 'exact',
      expectedOutput: 'Ye Quest begins here...',
      successMessage: 'Ye be heading in the right direction, me hearty!',
      failureMessage: 'Oh no, ye be a little off there, boy, check the output again',
    },
  },
  {
    id: 'puzzle-2',
    type: 'code',
    number: '2',
    title: 'A walk on the ...',
    story: 'You feel like a proper adventure, so you go for a walk. However, we need to know where.',
    objective:
      "Create a variable called 'location' set to 'beach', then print a sentence combining it with a prompt string.",
    starterCode: `# Define a variable called 'location' and set the value to 'beach'


# below output the text "I went for a walk on the" and the variable to the screen.
`,
    checker: {
      match: 'exact',
      expectedOutput: 'I went for a walk on the beach',
      successMessage: 'Ye be heading in the right direction, me hearty!',
      failureMessage: 'Oh no, ye be a little off there, boy, check the output again',
    },
  },
  {
    id: 'puzzle-3',
    type: 'code',
    number: '3',
    title: 'The walk down the beach',
    story:
      'As you wander down the beach, you pass various points of interest. As you go, you make a note of them, so that you can recall your way back.',
    objective: 'Create an array and list it in order.',
    bullets: [
      'Pier',
      'Ice Cream van',
      'Rough stones',
      'The smooth part of the beach',
      'The rockpools',
      'The edge of the shore',
    ],
    starterCode: `# create an array called 'locations' and assign to it the values (cut and pasted) from the bullet points above.
# Get the punctuation right.


# Use a loop to print all the locations in order
`,
    checker: {
      match: 'exact',
      expectedOutput:
        'Pier\nIce Cream van\nRough stones\nThe smooth part of the beach\nThe rockpools\nThe edge of the shore',
      successMessage: 'Ye be heading in the right direction, me hearty!',
      failureMessage: 'Oh no, ye be a little off there, boy, check the output again',
    },
  },
  {
    id: 'puzzle-3-bonus',
    type: 'code',
    number: 'Bonus',
    title: 'Extra Bonus Activity',
    story: 'Feeling confident? Try listing your walk down the beach in reverse.',
    objective: 'Create the same array as before, then loop over it backwards.',
    bullets: [
      'Pier',
      'Ice Cream van',
      'Rough stones',
      'The smooth part of the beach',
      'The rockpools',
      'The edge of the shore',
    ],
    starterCode: `# create an array called 'locations' and assign to it the values (cut and pasted) from the bullet points above as before.
# Get the punctuation right.


# Use a loop to print all the locations backwards
`,
    checker: {
      match: 'exact',
      expectedOutput:
        'The edge of the shore\nThe rockpools\nThe smooth part of the beach\nRough stones\nIce Cream van\nPier',
      successMessage: 'Ye be heading in the right direction, me hearty!',
      failureMessage: 'Oh no, ye be a little off there, boy, check the output again',
    },
  },
  {
    id: 'puzzle-4',
    type: 'code',
    number: '4',
    title: 'Ahoy! The Message in the Bottle',
    story:
      "Look! Ye've found an old message in a bottle, but it's in code! It appears to be an ancient message. Decode it to reveal the next clue!",
    objective: 'Reverse the coded string to find the hidden message.',
    starterCode: `message = ".ebordraw em ni xob eht dniF .87 eb rebmun ykcul em dna 8171 eb htrib ym fo raey ehT"
# decode the message in the line below
decoded_message = # Your answer here
print("The decoded message is", decoded_message)
`,
    checker: null,
  },
  {
    id: 'puzzle-5',
    type: 'code',
    number: '5',
    title: 'Pay the First Mate',
    story:
      "The First Mate says \"To come onboard, ye need to pay the sum of £2.75, but I don't have exact change. Ye's goin' to have to pull out all the right change from your pockets to pay me and come 'aboard\"",
    objective: 'Work out which coins you need to give the First Mate to reach 275.',
    bullets: ['£2 coins: 1', '£1 coins: 2', '50p coins: 2', '20p coins: 1', '10p coins: 3', '5p coins: 2'],
    starterCode: `# Part One: create an array of the coins called "coins" and record the values of each coin in them

print("The Value of my coins is: ", #Your answer here)

# Part Two: How many coins to give the First Mate
num_2pound =
num_1pound =
num_fiftypee =
num_twenty =
num_ten =
num_five =

# Work out how much that would pay out and amend the above until you hit 275
paying_out= #Your answer here

print("The total is", paying_out)
`,
    checker: {
      match: 'exact',
      expectedOutput: 'The total is 275',
      successMessage: 'Ye pays the First Mate and he lets ye on board',
      failureMessage: 'Oh no, ye be a little off there, boy, check the output again',
    },
  },
  {
    id: 'puzzle-6',
    type: 'code',
    number: '6',
    title: "The Pirate's Passcode",
    story:
      "To unlock Pirate Pete's treasure chest, ye need a 4-digit code. Combine Pirate Pete's birth year (ignoring the century) and lucky number, but the code must be 4 digits long!",
    objective: 'Cast integers and strings together to build a specific 4-digit code.',
    starterCode: `# use casting to get the right parts of the strings and numbers from the input
year =
lucky_number =
passcode =
print("Your pirate passcode is:", passcode)
`,
    checker: {
      match: 'exact',
      expectedOutput: 'Your pirate passcode is: 1778',
      successMessage: 'Garr! Ye be on the right track me hearty!',
      failureMessage: "Oooo - tha's not right young 'un - try getting that passscode again!",
    },
  },
  {
    id: 'puzzle-7',
    type: 'code',
    number: '7',
    title: 'Gold or No Gold? The Weighty Decision',
    story:
      'Arrr! Work out the average of them weights from ye bill of receipt and then use Pete\'s trusty scale to tell if a treasure chest be heavy enough with gold. If it weighs over 50, it’s a keeper!',
    objective: 'Work out the average weight, then compare it against 50.',
    starterCode: `receipts=[47, 53, 30, 50, 70, 49, 51, 50, 49, 51, 46]
weight =

# put the comparison around these outputs
#Your code here
  print("Ye found real gold! Have a compass!")
#Your code here
  # and this one if it isn't gold
  print("Empty as me soul, the gold must be buried somewhere - perhaps on an Island?")
`,
    checker: {
      match: 'exact',
      expectedOutput: 'Empty as me soul, the gold must be buried somewhere - perhaps on an Island?',
      successMessage: 'Ye be heading in the right direction, me hearty!',
      failureMessage: 'Oh no, ye be a little off there, boy, check the output again',
    },
  },
  {
    id: 'puzzle-8',
    type: 'code',
    number: '8',
    title: 'The Compass Points the Way!',
    story:
      "Yer map shows compass directions as numbers (0 for North, 1 for East, etc.). Rotate the compass 'round twice to get the final directions!",
    objective: 'Use list indexing to work out the final compass direction.',
    starterCode: `compass = ["North", "East", "South", "West"]
# do your calculation here
compass_direction = #Your Answer here
print("Me compass says to ye, Go", compass_direction)
`,
    checker: {
      match: 'exact',
      expectedOutput: 'Me compass says to ye, Go South',
      successMessage: 'Ye be heading in the right direction, me hearty!',
      failureMessage: 'Oh no, ye be a little off there, boy, check the output again',
    },
  },
  {
    id: 'puzzle-9',
    type: 'code',
    number: '9',
    title: 'Shuffling the Pieces of the Map',
    story: 'The treasure map be torn to pieces, but if ye sort ‘em alphabetically, the path will be clear!',
    objective: 'Sort the shuffled map fragments back into the original order.',
    starterCode: `# Original 4x4 map
original_map = [
    ['A', 'B', 'C', 'D'],
    ['E', 'F', 'G', 'H'],
    ['I', 'J', 'K', 'L'],
    ['M', 'N', 'O', 'P']
]

# Display the original map
print("\\nThis is how the map should look:")
for row in original_map:
    print(' '.join(row))

# This is how the map appears
shuffled_map = [
    ['E', 'F', 'A', 'B'],
    ['I', 'J', 'M', 'N'],
    ['C', 'G', 'H', 'D'],
    ['O', 'L', 'K', 'P']
]

# Display the shuffled map
print("\\nThis is the Jumbled up map:")
for row in #Your Answer Here
    #Your answer here

# Goal: Rearrange to match the original map
solved_map = sorted(pieces)

# Convert the list of pieces back into a 4x4 solved map
solved_map = #Your answer here

# Display the solved map
print("\\nSolved Map:")
for row in solved_map:
    #Your answer here
`,
    checker: {
      match: 'exact',
      expectedOutput: `This is how the map should look:
A B C D
E F G H
I J K L
M N O P

This is the Jumbled up map:
E F A B
I J M N
C G H D
O L K P

Solved Map:
A B C D
E F G H
I J K L
M N O P`,
      successMessage: 'Ye be heading in the right direction, me hearty!',
      failureMessage: 'Oh no, ye be a little off there, boy, check the output again',
    },
  },
  {
    id: 'puzzle-10',
    type: 'code',
    number: '10',
    title: "A Pirate's Number Game",
    story:
      'There are numbers all around the edge of the map. It seems Pirate Pete used numbers to disguise his location. Use the clues in the list to find the hidden number!',
    objective: 'Work with the numbers in the list and calculate their sum.',
    starterCode: `numbers = [1011, 20111, 15722, 5244, 10422, 30111, 110, 4500, 7111, 28, 19827, 721, 97, 1718, 2311, 419, 417, 2245, 17332, 234, 117223]
# work out a sum of the numbers below
ye_sum_of_numbers = #Your answer here
print("Ye sum of coordinates be:", ye_sum_of_numbers)
`,
    checker: {
      match: 'exact',
      expectedOutput: 'Ye sum of coordinates be: 256914',
      successMessage: 'Ye be heading in the right direction, me hearty!',
      failureMessage: 'Oh no, ye be a little off there, boy, check the output again',
    },
  },
  {
    id: 'puzzle-11',
    type: 'code',
    number: '11',
    title: "Deciphering Pete's True Name",
    story: 'The Pirate’s real name is hidden in this strange scrambled word! Unscramble it, or he may haunt ye!',
    objective: 'Use basic string manipulation to reorder the characters.',
    starterCode: `scrambled = "oreym"
# hint: you will need to convert the array by joining them together
unscrambled = #Your answer here
print("Pirate Pete's true name be:", unscrambled)
`,
    checker: null,
  },
  {
    id: 'puzzle-12',
    type: 'code',
    number: '12',
    title: 'The Lost Coordinates',
    story:
      'Ye coordinates I did hide as ye_sum_of_numbers were given as one big number. Split it up to find the X and Y positions of the treasure!',
    objective:
      'Cast the sum of numbers into a string, split it into two 3-digit numbers, and cast them back into integers.',
    starterCode: `ye_sum_of_numbers = 256914
#cast ye_sum_of_numbers to a string
coordinates = #Your answer here
# split the cordinates and cast them to integers below
x_coordinate = #Your code here
y_coordinate = #Your answer here
print("X coordinate:", x_coordinate)
print("Y coordinate:", y_coordinate)
`,
    checker: null,
  },
  {
    id: 'puzzle-13',
    type: 'code',
    number: '13',
    title: 'Avoid the Traps in the Cave of the Skull!',
    story:
      'Be careful! Random traps lie ahead, but only if ye walk the wrong way. Use a random number and logic to avoid the danger!',
    objective:
      'Ten turns, each with a 50% chance of triggering a trap. Three injuries and you perish - survive to the end and you’re through.',
    starterCode: `import random
turns = 0
injuries = 0

for turns in range(1,10):
  walk_direction=input(f"Step {turns} Current injuries {injuries}: Turn Left or Right?").lower()
  print(f"You turn to the {walk_direction}")
  injury = random.randint(0,1)
  if injury==1:
    injuries = injuries + 1
    print(f"Oh, no a trap causes you an injury. You now have {injuries} injuries on your body!")
  if injuries>2:
    print(f"You have died from an excessive amount of injuries.")
    break

if injuries<3:
  print("You have survived the dangerous path through the cave of the skull!")
`,
    checker: {
      match: 'contains',
      expectedOutput: 'You have survived the dangerous path through the cave of the skull!',
      successMessage: 'Ye have survived the cave - nearly there, matey!',
      failureMessage: 'Ye perished in the cave of the skull... take a breath and try the walk again!',
    },
  },
  {
    id: 'puzzle-14',
    type: 'gate',
    number: '14',
    title: 'X Marks the Spot!',
    story: "Ye've made it to the spot where the 'X' be on yer map! Dig in the exact spot to reveal the buried treasure!",
    objective: 'Enter the X and Y coordinates you worked out earlier to confirm your answer.',
    fields: [
      { id: 'x', label: 'X coordinate' },
      { id: 'y', label: 'Y coordinate' },
    ],
    checker: {
      check: (values) => values.x?.trim() === '256' && values.y?.trim() === '914',
      successMessage:
        "Congratulations, ye found Pirate Pete’s Treasure! Say me true name to magically open the treasure!",
      failureMessage: 'Arr! Ye be in the wrong place!',
    },
  },
  {
    id: 'puzzle-15',
    type: 'gate',
    number: '15',
    title: 'The Magic Treasure Chest',
    story:
      "There is no lock on the treasure chest and it seems sealed tight. The breeze seems to carry with it a faint echo of a name - was that Pirate Pete's true name? You lean close and whisper it to the chest.",
    objective: "Enter Pirate Pete's true name, deciphered earlier, to open the chest.",
    fields: [{ id: 'name', label: "Enter Pirate Pete's True Name" }],
    checker: {
      check: (values) => values.name?.trim().toLowerCase() === 'emory',
      successMessage: 'The Chest opens an ye be rich!',
      failureMessage: "The chest refuses to open. Ye stays as poor as a ship's mouse.",
    },
  },
  {
    id: 'ending',
    type: 'ending',
    title: 'Did you find the treasure?',
    story: 'How did you find the adventure?',
  },
];
