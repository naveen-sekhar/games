/**
 * Mr. White - Social Deduction Party Game
 * A web-based implementation of the popular party game
 */

// ==================== WORD DATABASE ====================
const WORD_DATABASE = {
    animals: {
        name: "🐾 Animals",
        pairs: [
            { civilian: "Dog", undercover: "Wolf" },
            { civilian: "Cat", undercover: "Tiger" },
            { civilian: "Elephant", undercover: "Mammoth" },
            { civilian: "Dolphin", undercover: "Shark" },
            { civilian: "Eagle", undercover: "Hawk" },
            { civilian: "Lion", undercover: "Cheetah" },
            { civilian: "Rabbit", undercover: "Hare" },
            { civilian: "Penguin", undercover: "Puffin" },
            { civilian: "Horse", undercover: "Donkey" },
            { civilian: "Butterfly", undercover: "Moth" },
            { civilian: "Zebra", undercover: "Striped Horse" },
            { civilian: "Giraffe", undercover: "Okapi" },
            { civilian: "Bear", undercover: "Panda" },
            { civilian: "Whale", undercover: "Porpoise" },
            { civilian: "Owl", undercover: "Falcon" },
            { civilian: "Snake", undercover: "Lizard" },
            { civilian: "Frog", undercover: "Toad" },
            { civilian: "Fox", undercover: "Jackal" },
            { civilian: "Deer", undercover: "Moose" },
            { civilian: "Cow", undercover: "Buffalo" },
            { civilian: "Pig", undercover: "Boar" },
            { civilian: "Sheep", undercover: "Goat" },
            { civilian: "Chicken", undercover: "Turkey" },
            { civilian: "Duck", undercover: "Goose" },
            { civilian: "Parrot", undercover: "Macaw" },
            { civilian: "Spider", undercover: "Scorpion" },
            { civilian: "Ant", undercover: "Termite" },
            { civilian: "Bee", undercover: "Wasp" },
            { civilian: "Fish", undercover: "Trout" },
            { civilian: "Squirrel", undercover: "Chipmunk" },
            { civilian: "Porcupine", undercover: "Hedgehog" },
            { civilian: "Otter", undercover: "Weasel" },
            { civilian: "Badger", undercover: "Raccoon" },
            { civilian: "Kangaroo", undercover: "Wallaby" },
            { civilian: "Koala", undercover: "Wombat" },
            { civilian: "Monkey", undercover: "Ape" },
            { civilian: "Gorilla", undercover: "Chimpanzee" },
            { civilian: "Camel", undercover: "Llama" },
            { civilian: "Ostrich", undercover: "Emu" },
            { civilian: "Crocodile", undercover: "Alligator" },
            { civilian: "Turtle", undercover: "Tortoise" },
            { civilian: "Crab", undercover: "Lobster" },
            { civilian: "Octopus", undercover: "Squid" },
            { civilian: "Starfish", undercover: "Sea Urchin" },
            { civilian: "Jellyfish", undercover: "Sea Anemone" },
            { civilian: "Peacock", undercover: "Pheasant" },
            { civilian: "Swan", undercover: "Flamingo" },
            { civilian: "Stork", undercover: "Crane" },
            { civilian: "Vulture", undercover: "Raven" },
            { civilian: "Cheetah", undercover: "Leopard" },
            { civilian: "Hyena", undercover: "Jackal" },
            { civilian: "Leopard", undercover: "Jaguar" },
            { civilian: "Puma", undercover: "Cougar" },
            { civilian: "Salmon", undercover: "Pike" },
            { civilian: "Tuna", undercover: "Mackerel" },
            { civilian: "Sloth", undercover: "Anteater" },
            { civilian: "Armadillo", undercover: "Pangolin" },
            { civilian: "Hamster", undercover: "Guinea Pig" },
            { civilian: "Gerbil", undercover: "Mouse" },
            { civilian: "Lizard", undercover: "Salamander" },
            { civilian: "Newt", undercover: "Axolotl" },
            { civilian: "Caterpillar", undercover: "Larva" },
            { civilian: "Dragonfly", undercover: "Damselfly" },
            { civilian: "Grasshopper", undercover: "Cricket" },
            { civilian: "Mantis", undercover: "Katydid" },
            { civilian: "Beetle", undercover: "Firefly" },
            { civilian: "Ladybug", undercover: "Cicada" },
            { civilian: "Snail", undercover: "Slug" },
            { civilian: "Worm", undercover: "Leech" },
            { civilian: "Mole", undercover: "Shrew" },
            { civilian: "Lynx", undercover: "Bobcat" },
            { civilian: "Reindeer", undercover: "Elk" },
            { civilian: "Antelope", undercover: "Gazelle" },
            { civilian: "Bison", undercover: "Yak" },
            { civilian: "Hippopotamus", undercover: "Rhinoceros" },
            { civilian: "Porcupine", undercover: "Quill Pig" },
            { civilian: "Alpaca", undercover: "Vicuña" },
            { civilian: "Chinchilla", undercover: "Degu" },
            { civilian: "Platypus", undercover: "Echidna" },
            { civilian: "Lemur", undercover: "Loris" },
            { civilian: "Gibbon", undercover: "Orangutan" },
            { civilian: "Baboon", undercover: "Mandrill" },
            { civilian: "Capybara", undercover: "Nutria" },
            { civilian: "Porcupine", undercover: "Spiny Anteater" },
            { civilian: "Gibbon", undercover: "Siamang" },
            { civilian: "Lemmings", undercover: "Voles" },
            { civilian: "Pronghorn", undercover: "Mountain Goat" },
            { civilian: "Wildebeest", undercover: "Gnu" },
            { civilian: "Impala", undercover: "Springbok" },
            { civilian: "Narwhal", undercover: "Beluga" },
            { civilian: "Walrus", undercover: "Sea Lion" },
            { civilian: "Seal", undercover: "Manatee" },
            { civilian: "Dugong", undercover: "Sirenian" },
            { civilian: "Hummingbird", undercover: "Sunbird" },
            { civilian: "Woodpecker", undercover: "Flicker" },
            { civilian: "Sparrow", undercover: "Finch" },
            { civilian: "Raven", undercover: "Crow" },
            { civilian: "Pigeon", undercover: "Dove" },
            { civilian: "Chicken", undercover: "Quail" },
            { civilian: "Grouse", undercover: "Partridge" }
        ]
    },
    food: {
        name: "🍕 Food",
        pairs: [
            { civilian: "Pizza", undercover: "Flatbread" },
            { civilian: "Burger", undercover: "Sandwich" },
            { civilian: "Sushi", undercover: "Sashimi" },
            { civilian: "Ice Cream", undercover: "Frozen Yogurt" },
            { civilian: "Coffee", undercover: "Tea" },
            { civilian: "Pasta", undercover: "Noodles" },
            { civilian: "Chocolate", undercover: "Cocoa" },
            { civilian: "Cheese", undercover: "Butter" },
            { civilian: "Apple", undercover: "Pear" },
            { civilian: "Orange", undercover: "Tangerine" },
            { civilian: "Bread", undercover: "Bagel" },
            { civilian: "Rice", undercover: "Couscous" },
            { civilian: "Chicken", undercover: "Turkey" },
            { civilian: "Beef", undercover: "Pork" },
            { civilian: "Fish", undercover: "Salmon" },
            { civilian: "Salad", undercover: "Slaw" },
            { civilian: "Soup", undercover: "Broth" },
            { civilian: "Steak", undercover: "Roast" },
            { civilian: "Bacon", undercover: "Ham" },
            { civilian: "Egg", undercover: "Omelet" },
            { civilian: "Pancake", undercover: "Waffle" },
            { civilian: "Cereal", undercover: "Granola" },
            { civilian: "Milk", undercover: "Yogurt" },
            { civilian: "Donut", undercover: "Pastry" },
            { civilian: "Cookie", undercover: "Brownie" },
            { civilian: "Candy", undercover: "Taffy" },
            { civilian: "Potato", undercover: "Yam" },
            { civilian: "Carrot", undercover: "Parsnip" },
            { civilian: "Broccoli", undercover: "Cauliflower" },
            { civilian: "Spinach", undercover: "Kale" },
            { civilian: "Corn", undercover: "Squash" },
            { civilian: "Tomato", undercover: "Pepper" },
            { civilian: "Onion", undercover: "Garlic" },
            { civilian: "Banana", undercover: "Plantain" },
            { civilian: "Strawberry", undercover: "Raspberry" },
            { civilian: "Blueberry", undercover: "Blackberry" },
            { civilian: "Grape", undercover: "Raisin" },
            { civilian: "Lemon", undercover: "Lime" },
            { civilian: "Watermelon", undercover: "Cantaloupe" },
            { civilian: "Pineapple", undercover: "Papaya" },
            { civilian: "Mango", undercover: "Peach" },
            { civilian: "Avocado", undercover: "Guacamole" },
            { civilian: "Almond", undercover: "Walnut" },
            { civilian: "Peanut", undercover: "Cashew" },
            { civilian: "Olive", undercover: "Pickle" },
            { civilian: "Bean", undercover: "Lentil" },
            { civilian: "Pea", undercover: "Chickpea" },
            { civilian: "Taco", undercover: "Burrito" },
            { civilian: "Quesadilla", undercover: "Enchilada" },
            { civilian: "Meatball", undercover: "Dumpling" },
            { civilian: "Shrimp", undercover: "Lobster" },
            { civilian: "Crab", undercover: "Oyster" },
            { civilian: "Clam", undercover: "Mussel" },
            { civilian: "Squid", undercover: "Octopus" },
            { civilian: "Pistachio", undercover: "Pecan" },
            { civilian: "Sunflower", undercover: "Pumpkin" },
            { civilian: "Sesame", undercover: "Poppy Seed" },
            { civilian: "Cinnamon", undercover: "Nutmeg" },
            { civilian: "Vanilla", undercover: "Almond Extract" },
            { civilian: "Honey", undercover: "Maple Syrup" },
            { civilian: "Ketchup", undercover: "Mustard" },
            { civilian: "Mayonnaise", undercover: "Sour Cream" },
            { civilian: "Salsa", undercover: "Guacamole" },
            { civilian: "Hummus", undercover: "Tahini" },
            { civilian: "Pesto", undercover: "Chimichurri" },
            { civilian: "BBQ Sauce", undercover: "Hot Sauce" },
            { civilian: "Gravy", undercover: "Cream Sauce" },
            { civilian: "Croissant", undercover: "Danish" },
            { civilian: "Muffin", undercover: "Cupcake" },
            { civilian: "Cake", undercover: "Pudding" },
            { civilian: "Pie", undercover: "Tart" },
            { civilian: "Cheesecake", undercover: "Tiramisu" },
            { civilian: "Candy Cane", undercover: "Lollipop" },
            { civilian: "Marshmallow", undercover: "Meringue" },
            { civilian: "Gummy", undercover: "Jelly" },
            { civilian: "Caramel", undercover: "Toffee" },
            { civilian: "Fudge", undercover: "Nougat" },
            { civilian: "Wafer", undercover: "Cracker" },
            { civilian: "Pretzel", undercover: "Chip" },
            { civilian: "Popcorn", undercover: "Nut Mix" },
            { civilian: "Trail Mix", undercover: "Granola Bar" },
            { civilian: "Smoothie", undercover: "Milkshake" },
            { civilian: "Juice", undercover: "Punch" },
            { civilian: "Soda", undercover: "Sparkling Water" },
            { civilian: "Beer", undercover: "Cider" },
            { civilian: "Wine", undercover: "Sake" },
            { civilian: "Whiskey", undercover: "Rum" },
            { civilian: "Vodka", undercover: "Tequila" },
            { civilian: "Gin", undercover: "Brandy" },
            { civilian: "Margarita", undercover: "Daiquiri" },
            { civilian: "Martini", undercover: "Mojito" },
            { civilian: "Espresso", undercover: "Cappuccino" },
            { civilian: "Latte", undercover: "Macchiato" },
            { civilian: "Mocha", undercover: "Americano" },
            { civilian: "Iced Coffee", undercover: "Cold Brew" }
        ]
    },
    places: {
        name: "🌍 Places",
        pairs: [
            { civilian: "Beach", undercover: "Lake" },
            { civilian: "Mountain", undercover: "Hill" },
            { civilian: "Library", undercover: "Bookstore" },
            { civilian: "Hospital", undercover: "Clinic" },
            { civilian: "Airport", undercover: "Train Station" },
            { civilian: "Museum", undercover: "Art Gallery" },
            { civilian: "Restaurant", undercover: "Cafe" },
            { civilian: "Park", undercover: "Garden" },
            { civilian: "School", undercover: "University" },
            { civilian: "Cinema", undercover: "Theater" },
            { civilian: "Mall", undercover: "Bazaar" },
            { civilian: "Bank", undercover: "ATM" },
            { civilian: "Hotel", undercover: "Resort" },
            { civilian: "Office", undercover: "Workspace" },
            { civilian: "House", undercover: "Apartment" },
            { civilian: "Church", undercover: "Chapel" },
            { civilian: "Gym", undercover: "Studio" },
            { civilian: "Pool", undercover: "Spa" },
            { civilian: "Market", undercover: "Store" },
            { civilian: "Street", undercover: "Avenue" },
            { civilian: "Bridge", undercover: "Tunnel" },
            { civilian: "Forest", undercover: "Jungle" },
            { civilian: "Desert", undercover: "Canyon" },
            { civilian: "Island", undercover: "Peninsula" },
            { civilian: "Valley", undercover: "Basin" },
            { civilian: "Farm", undercover: "Ranch" },
            { civilian: "Vineyard", undercover: "Orchard" },
            { civilian: "Factory", undercover: "Warehouse" },
            { civilian: "Harbor", undercover: "Port" },
            { civilian: "Castle", undercover: "Palace" },
            { civilian: "Monastery", undercover: "Abbey" },
            { civilian: "Stadium", undercover: "Arena" },
            { civilian: "Theater", undercover: "Amphitheater" },
            { civilian: "Opera House", undercover: "Concert Hall" },
            { civilian: "Gallery", undercover: "Atrium" },
            { civilian: "Tower", undercover: "Monument" },
            { civilian: "Fountain", undercover: "Waterfall" },
            { civilian: "Shrine", undercover: "Temple" },
            { civilian: "Prison", undercover: "Jail" },
            { civilian: "Cemetery", undercover: "Tomb" },
            { civilian: "Zoo", undercover: "Nature Reserve" },
            { civilian: "Aquarium", undercover: "Fish Tank" },
            { civilian: "Greenhouse", undercover: "Nursery" },
            { civilian: "Laboratory", undercover: "Research Center" },
            { civilian: "Observatory", undercover: "Planetarium" },
            { civilian: "Lighthouse", undercover: "Beacon" },
            { civilian: "Market Square", undercover: "Town Center" },
            { civilian: "Plaza", undercover: "Courtyard" },
            { civilian: "Subway", undercover: "Metro" },
            { civilian: "Bus Station", undercover: "Terminal" },
            { civilian: "Parking Lot", undercover: "Garage" },
            { civilian: "Gas Station", undercover: "Service Stop" },
            { civilian: "Laundromat", undercover: "Dry Cleaners" },
            { civilian: "Barbershop", undercover: "Salon" },
            { civilian: "Pharmacy", undercover: "Apothecary" },
            { civilian: "Grocery", undercover: "Supermarket" },
            { civilian: "Bakery", undercover: "Pastry Shop" },
            { civilian: "Butcher", undercover: "Meat Market" },
            { civilian: "Fish Market", undercover: "Seafood Stand" },
            { civilian: "Florist", undercover: "Nursery" },
            { civilian: "Bookstore", undercover: "Library" },
            { civilian: "Toy Store", undercover: "Game Shop" },
            { civilian: "Clothing Store", undercover: "Boutique" },
            { civilian: "Shoe Store", undercover: "Footwear Shop" },
            { civilian: "Jewelry Store", undercover: "Pawn Shop" },
            { civilian: "Electronics Store", undercover: "Tech Shop" },
            { civilian: "Furniture Store", undercover: "Design Studio" },
            { civilian: "Car Dealership", undercover: "Auto Shop" },
            { civilian: "Pet Store", undercover: "Veterinary Clinic" },
            { civilian: "Art Supply Store", undercover: "Craft Shop" },
            { civilian: "Music Store", undercover: "Recording Studio" },
            { civilian: "Sports Bar", undercover: "Tavern" },
            { civilian: "Nightclub", undercover: "Lounge" },
            { civilian: "Karaoke Bar", undercover: "Music Venue" },
            { civilian: "Hotel Lobby", undercover: "Reception Area" },
            { civilian: "Penthouse", undercover: "Suite" },
            { civilian: "Basement", undercover: "Cellar" },
            { civilian: "Attic", undercover: "Loft" },
            { civilian: "Kitchen", undercover: "Pantry" },
            { civilian: "Bedroom", undercover: "Sleeping Quarter" },
            { civilian: "Bathroom", undercover: "Restroom" },
            { civilian: "Living Room", undercover: "Den" },
            { civilian: "Dining Room", undercover: "Breakfast Nook" },
            { civilian: "Office", undercover: "Study" },
            { civilian: "Library", undercover: "Reading Room" },
            { civilian: "Nursery", undercover: "Playroom" },
            { civilian: "Hallway", undercover: "Corridor" },
            { civilian: "Stairs", undercover: "Landing" },
            { civilian: "Elevator", undercover: "Lift" },
            { civilian: "Balcony", undercover: "Terrace" },
            { civilian: "Patio", undercover: "Veranda" },
            { civilian: "Deck", undercover: "Boardwalk" },
            { civilian: "Porch", undercover: "Stoop" },
            { civilian: "Driveway", undercover: "Entrance" },
            { civilian: "Garden", undercover: "Botanical Park" },
            { civilian: "Playground", undercover: "Recreational Area" },
            { civilian: "Picnic Area", undercover: "Rest Stop" }
        ]
    },
    objects: {
        name: "📦 Objects",
        pairs: [
            { civilian: "Phone", undercover: "Tablet" },
            { civilian: "Chair", undercover: "Stool" },
            { civilian: "Book", undercover: "Magazine" },
            { civilian: "Clock", undercover: "Watch" },
            { civilian: "Lamp", undercover: "Candle" },
            { civilian: "Mirror", undercover: "Window" },
            { civilian: "Pillow", undercover: "Cushion" },
            { civilian: "Umbrella", undercover: "Parasol" },
            { civilian: "Glasses", undercover: "Sunglasses" },
            { civilian: "Wallet", undercover: "Purse" },
            { civilian: "Desk", undercover: "Table" },
            { civilian: "Bed", undercover: "Couch" },
            { civilian: "Door", undercover: "Gate" },
            { civilian: "Window", undercover: "Skylight" },
            { civilian: "Painting", undercover: "Poster" },
            { civilian: "Picture Frame", undercover: "Board" },
            { civilian: "Vase", undercover: "Jar" },
            { civilian: "Plate", undercover: "Bowl" },
            { civilian: "Cup", undercover: "Mug" },
            { civilian: "Spoon", undercover: "Fork" },
            { civilian: "Knife", undercover: "Blade" },
            { civilian: "Pot", undercover: "Pan" },
            { civilian: "Oven", undercover: "Stove" },
            { civilian: "Refrigerator", undercover: "Freezer" },
            { civilian: "Microwave", undercover: "Toaster" },
            { civilian: "Television", undercover: "Monitor" },
            { civilian: "Remote Control", undercover: "Controller" },
            { civilian: "Keyboard", undercover: "Keypad" },
            { civilian: "Mouse", undercover: "Trackpad" },
            { civilian: "Printer", undercover: "Scanner" },
            { civilian: "Camera", undercover: "Video Camera" },
            { civilian: "Headphones", undercover: "Earbuds" },
            { civilian: "Speaker", undercover: "Microphone" },
            { civilian: "Guitar", undercover: "Ukulele" },
            { civilian: "Piano", undercover: "Keyboard" },
            { civilian: "Drum", undercover: "Percussion" },
            { civilian: "Violin", undercover: "Viola" },
            { civilian: "Trumpet", undercover: "Trombone" },
            { civilian: "Flute", undercover: "Harmonica" },
            { civilian: "Bicycle", undercover: "Tricycle" },
            { civilian: "Car", undercover: "Truck" },
            { civilian: "Motorcycle", undercover: "Scooter" },
            { civilian: "Skateboard", undercover: "Roller Skates" },
            { civilian: "Ball", undercover: "Sphere" },
            { civilian: "Racket", undercover: "Paddle" },
            { civilian: "Baseball Bat", undercover: "Cricket Bat" },
            { civilian: "Net", undercover: "Cage" },
            { civilian: "Rope", undercover: "String" },
            { civilian: "Chain", undercover: "Link" },
            { civilian: "Lock", undercover: "Padlock" },
            { civilian: "Key", undercover: "Keycard" },
            { civilian: "Flashlight", undercover: "Torch" },
            { civilian: "Battery", undercover: "Power Cell" },
            { civilian: "Lightbulb", undercover: "LED" },
            { civilian: "Wire", undercover: "Cable" },
            { civilian: "Outlet", undercover: "Socket" },
            { civilian: "Switch", undercover: "Button" },
            { civilian: "Thermostat", undercover: "Dial" },
            { civilian: "Fan", undercover: "Blower" },
            { civilian: "Heater", undercover: "Radiator" },
            { civilian: "Air Conditioner", undercover: "Cooler" },
            { civilian: "Humidifier", undercover: "Dehumidifier" },
            { civilian: "Vacuum", undercover: "Sweeper" },
            { civilian: "Broom", undercover: "Duster" },
            { civilian: "Mop", undercover: "Cloth" },
            { civilian: "Bucket", undercover: "Basin" },
            { civilian: "Trash Can", undercover: "Dumpster" },
            { civilian: "Mailbox", undercover: "Letterbox" },
            { civilian: "Calendar", undercover: "Planner" },
            { civilian: "Pen", undercover: "Pencil" },
            { civilian: "Marker", undercover: "Crayon" },
            { civilian: "Eraser", undercover: "Whiteout" },
            { civilian: "Notebook", undercover: "Notepad" },
            { civilian: "Ruler", undercover: "Measuring Tape" },
            { civilian: "Scissors", undercover: "Cutting Tool" },
            { civilian: "Stapler", undercover: "Tape Dispenser" },
            { civilian: "Paper Clip", undercover: "Binder Clip" },
            { civilian: "Magnifying Glass", undercover: "Loupe" },
            { civilian: "Telescope", undercover: "Binoculars" },
            { civilian: "Microscope", undercover: "Magnifier" },
            { civilian: "Thermometer", undercover: "Gauge" },
            { civilian: "Scale", undercover: "Balance" },
            { civilian: "Measuring Cup", undercover: "Syringe" },
            { civilian: "Spoon", undercover: "Stirrer" },
            { civilian: "Blender", undercover: "Mixer" },
            { civilian: "Whisk", undercover: "Beater" },
            { civilian: "Spatula", undercover: "Turner" },
            { civilian: "Tongs", undercover: "Tweezers" },
            { civilian: "Colander", undercover: "Strainer" },
            { civilian: "Grater", undercover: "Shredder" },
            { civilian: "Peeler", undercover: "Scraper" },
            { civilian: "Can Opener", undercover: "Bottle Opener" },
            { civilian: "Corkscrew", undercover: "Wine Key" },
            { civilian: "Cutting Board", undercover: "Chopping Block" },
            { civilian: "Wok", undercover: "Skillet" },
            { civilian: "Pressure Cooker", undercover: "Slow Cooker" },
            { civilian: "Toaster Oven", undercover: "Convection Oven" },
            { civilian: "Food Processor", undercover: "Chopper" },
            { civilian: "Coffee Maker", undercover: "Espresso Machine" },
            { civilian: "Dishwasher", undercover: "Sanitizer" }
        ]
    },
    sports: {
        name: "⚽ Sports",
        pairs: [
            { civilian: "Soccer", undercover: "Football" },
            { civilian: "Basketball", undercover: "Volleyball" },
            { civilian: "Tennis", undercover: "Badminton" },
            { civilian: "Swimming", undercover: "Diving" },
            { civilian: "Running", undercover: "Jogging" },
            { civilian: "Cycling", undercover: "Motorcycling" },
            { civilian: "Boxing", undercover: "Wrestling" },
            { civilian: "Golf", undercover: "Mini Golf" },
            { civilian: "Skiing", undercover: "Snowboarding" },
            { civilian: "Yoga", undercover: "Pilates" },
            { civilian: "Baseball", undercover: "Softball" },
            { civilian: "Cricket", undercover: "Wicket" },
            { civilian: "Lacrosse", undercover: "Field Hockey" },
            { civilian: "Handball", undercover: "Racquetball" },
            { civilian: "Table Tennis", undercover: "Ping Pong" },
            { civilian: "Squash", undercover: "Racquets" },
            { civilian: "Archery", undercover: "Bow Hunting" },
            { civilian: "Fencing", undercover: "Dueling" },
            { civilian: "Martial Arts", undercover: "Karate" },
            { civilian: "Judo", undercover: "Jujitsu" },
            { civilian: "Taekwondo", undercover: "Kung Fu" },
            { civilian: "Gymnastics", undercover: "Acrobatics" },
            { civilian: "Figure Skating", undercover: "Speed Skating" },
            { civilian: "Ice Hockey", undercover: "Roller Hockey" },
            { civilian: "Curling", undercover: "Shuffleboard" },
            { civilian: "Bowling", undercover: "Duckpin" },
            { civilian: "Billiards", undercover: "Snooker" },
            { civilian: "Darts", undercover: "Cornhole" },
            { civilian: "Rock Climbing", undercover: "Bouldering" },
            { civilian: "Mountaineering", undercover: "Hiking" },
            { civilian: "Trail Running", undercover: "Fell Running" },
            { civilian: "Skateboarding", undercover: "Longboarding" },
            { civilian: "Surfing", undercover: "Paddleboarding" },
            { civilian: "Windsurfing", undercover: "Kiteboarding" },
            { civilian: "Canoeing", undercover: "Kayaking" },
            { civilian: "Rowing", undercover: "Crew" },
            { civilian: "Sailing", undercover: "Yachting" },
            { civilian: "Fishing", undercover: "Fly Fishing" },
            { civilian: "Hunting", undercover: "Stalking" },
            { civilian: "Horseback Riding", undercover: "Equestrian" },
            { civilian: "Polo", undercover: "Pony Club" },
            { civilian: "Eventing", undercover: "Dressage" },
            { civilian: "Showjumping", undercover: "Cross Country" },
            { civilian: "Motor Racing", undercover: "Rally" },
            { civilian: "Formula One", undercover: "Indy Car" },
            { civilian: "Drag Racing", undercover: "Street Racing" },
            { civilian: "Off-roading", undercover: "ATV" },
            { civilian: "Motocross", undercover: "Enduro" },
            { civilian: "BMX", undercover: "Mountain Biking" },
            { civilian: "Downhill", undercover: "Cross-country" },
            { civilian: "Orienteering", undercover: "Rogaining" },
            { civilian: "Parkour", undercover: "Freerunning" },
            { civilian: "Skateboard Tricks", undercover: "Freestyle" },
            { civilian: "Rollerblade", undercover: "Speed Skating" },
            { civilian: "Roller Derby", undercover: "Roller Skating" },
            { civilian: "Cheerleading", undercover: "Cheer Sport" },
            { civilian: "Pommel Horse", undercover: "Vault" },
            { civilian: "Parallel Bars", undercover: "High Bar" },
            { civilian: "Balance Beam", undercover: "Uneven Bars" },
            { civilian: "Floor Exercise", undercover: "Rhythmic Gymnastics" },
            { civilian: "Trampoline", undercover: "Tumbling" },
            { civilian: "Synchronized Swimming", undercover: "Water Ballet" },
            { civilian: "Pentathlon", undercover: "Decathlon" },
            { civilian: "Biathlon", undercover: "Triathlon" },
            { civilian: "Orienteering", undercover: "Trail Orienteering" },
            { civilian: "Sport Climbing", undercover: "Speed Climbing" },
            { civilian: "Kin-Ball", undercover: "Newcomb Ball" },
            { civilian: "Tchoukball", undercover: "Netball" },
            { civilian: "Quidditch", undercover: "Ultimate Frisbee" },
            { civilian: "Pickleball", undercover: "Paddleball" },
            { civilian: "Platform Diving", undercover: "Springboard Diving" },
            { civilian: "Weightlifting", undercover: "Powerlifting" },
            { civilian: "Strongman", undercover: "Crossfit" },
            { civilian: "Bodybuilding", undercover: "Fitness" },
            { civilian: "Aerobics", undercover: "Zumba" },
            { civilian: "Dance", undercover: "Ballet" },
            { civilian: "Tap Dance", undercover: "Jazz Dance" },
            { civilian: "Contemporary Dance", undercover: "Modern Dance" },
            { civilian: "Swing Dance", undercover: "Salsa" },
            { civilian: "Tango", undercover: "Waltz" },
            { civilian: "Breakdancing", undercover: "Popping" },
            { civilian: "Hip Hop Dance", undercover: "Freestyle" },
            { civilian: "Step Aerobics", undercover: "Spinning" },
            { civilian: "Rowing Machine", undercover: "Ergometer" },
            { civilian: "Elliptical", undercover: "Stationary Bike" },
            { civilian: "Treadmill", undercover: "Stair Climber" },
            { civilian: "Swimming Pool", undercover: "Hot Tub" },
            { civilian: "Trampoline Park", undercover: "Jump House" },
            { civilian: "Obstacle Course", undercover: "Mud Run" }
        ]
    },
    movies: {
        name: "🎬 Movies & TV",
        pairs: [
            { civilian: "Netflix", undercover: "Hulu" },
            { civilian: "Marvel", undercover: "DC" },
            { civilian: "Star Wars", undercover: "Star Trek" },
            { civilian: "Harry Potter", undercover: "Lord of the Rings" },
            { civilian: "Disney", undercover: "Pixar" },
            { civilian: "Sitcom", undercover: "Drama" },
            { civilian: "Documentary", undercover: "Reality Show" },
            { civilian: "Animated", undercover: "Cartoon" },
            { civilian: "Horror", undercover: "Thriller" },
            { civilian: "Comedy", undercover: "Parody" },
            { civilian: "Action", undercover: "Adventure" },
            { civilian: "Romance", undercover: "Comedy-Romance" },
            { civilian: "Science Fiction", undercover: "Fantasy" },
            { civilian: "Western", undercover: "Crime Drama" },
            { civilian: "War Film", undercover: "Spy Thriller" },
            { civilian: "Mystery", undercover: "Detective Show" },
            { civilian: "Sports Movie", undercover: "Underdog Story" },
            { civilian: "Superhero", undercover: "Vigilante" },
            { civilian: "Superhero Team", undercover: "Supervillain" },
            { civilian: "Animated Film", undercover: "Stop-motion" },
            { civilian: "TV Series", undercover: "Web Series" },
            { civilian: "Movie", undercover: "Short Film" },
            { civilian: "Season", undercover: "Episode" },
            { civilian: "Channel", undercover: "Network" },
            { civilian: "Cable TV", undercover: "Streaming" },
            { civilian: "Broadcast", undercover: "Satellite" },
            { civilian: "Prime Video", undercover: "Apple TV+" },
            { civilian: "Disney+", undercover: "Peacock" },
            { civilian: "HBO Max", undercover: "Paramount+" },
            { civilian: "HBO", undercover: "Showtime" },
            { civilian: "Lifetime", undercover: "Hallmark" },
            { civilian: "Nickelodeon", undercover: "Disney Channel" },
            { civilian: "Cartoon Network", undercover: "Adult Swim" },
            { civilian: "Sci-Fi Channel", undercover: "SyFy" },
            { civilian: "History Channel", undercover: "Discovery Channel" },
            { civilian: "National Geographic", undercover: "Animal Planet" },
            { civilian: "Food Network", undercover: "HGTV" },
            { civilian: "AMC", undercover: "FX" },
            { civilian: "TBS", undercover: "TNT" },
            { civilian: "USA Network", undercover: "Bravo" },
            { civilian: "Arrow", undercover: "Supergirl" },
            { civilian: "The Flash", undercover: "Legends of Tomorrow" },
            { civilian: "Breaking Bad", undercover: "Better Call Saul" },
            { civilian: "The Office", undercover: "Parks and Rec" },
            { civilian: "Friends", undercover: "Seinfeld" },
            { civilian: "The Crown", undercover: "The Bridgertons" },
            { civilian: "Stranger Things", undercover: "Dark" },
            { civilian: "The Mandalorian", undercover: "The Book of Boba Fett" },
            { civilian: "Game of Thrones", undercover: "House of the Dragon" },
            { civilian: "The Witcher", undercover: "Lord of the Rings" },
            { civilian: "Sherlock", undercover: "Blacklist" },
            { civilian: "Mindhunter", undercover: "Profiler" },
            { civilian: "Dexter", undercover: "Criminal Minds" },
            { civilian: "Hannibal", undercover: "Psycho" },
            { civilian: "The Silence of the Lambs", undercover: "The Shining" },
            { civilian: "Inception", undercover: "The Matrix" },
            { civilian: "Interstellar", undercover: "Dune" },
            { civilian: "Avatar", undercover: "Alita Battle Angel" },
            { civilian: "Avengers", undercover: "X-Men" },
            { civilian: "Spider-Man", undercover: "Batman" },
            { civilian: "Superman", undercover: "Wonder Woman" },
            { civilian: "The Dark Knight", undercover: "Wonder Woman 1984" },
            { civilian: "Aquaman", undercover: "Flash" },
            { civilian: "Deadpool", undercover: "Logan" },
            { civilian: "Doctor Strange", undercover: "Eternals" },
            { civilian: "Thor", undercover: "Loki" },
            { civilian: "Iron Man", undercover: "Captain America" },
            { civilian: "Black Panther", undercover: "Captain Marvel" },
            { civilian: "The Avengers", undercover: "Ant-Man" },
            { civilian: "Guardians of the Galaxy", undercover: "Thor Ragnarok" },
            { civilian: "Fantastic Four", undercover: "Doctor Octopus" },
            { civilian: "Daredevil", undercover: "Jessica Jones" },
            { civilian: "Luke Cage", undercover: "Iron Fist" },
            { civilian: "The Defenders", undercover: "The Punisher" },
            { civilian: "WandaVision", undercover: "Loki Series" },
            { civilian: "What If...", undercover: "Marvel Legends" },
            { civilian: "The Expanse", undercover: "Battlestar Galactica" },
            { civilian: "The Boys", undercover: "Invincible" },
            { civilian: "Castlevania", undercover: "Demon Slayer" },
            { civilian: "Attack on Titan", undercover: "My Hero Academia" },
            { civilian: "One Punch Man", undercover: "Mob Psycho 100" },
            { civilian: "Death Note", undercover: "Code Geass" },
            { civilian: "Naruto", undercover: "Bleach" },
            { civilian: "Dragon Ball", undercover: "Jujutsu Kaisen" },
            { civilian: "Tokyo Ghoul", undercover: "Parasyte" },
            { civilian: "Fullmetal Alchemist", undercover: "Soul Eater" },
            { civilian: "Sailor Moon", undercover: "Cardcaptor Sakura" },
            { civilian: "Neon Genesis Evangelion", undercover: "Kill la Kill" },
            { civilian: "Steins;Gate", undercover: "Puella Magi Madoka Magica" },
            { civilian: "ReZero", undercover: "That Time I Got Reincarnated" },
            { civilian: "Sword Art Online", undercover: "Log Horizon" },
            { civilian: "Attack on Titan: The Final Season", undercover: "AOT: The Rumbling" }
        ]
    },
    cartoons: {
        name: "🎨 Cartoons",
        pairs: [
            { civilian: "Tom", undercover: "Jerry" },
            { civilian: "Mickey Mouse", undercover: "Donald Duck" },
            { civilian: "Bugs Bunny", undercover: "Daffy Duck" },
            { civilian: "SpongeBob", undercover: "Patrick" },
            { civilian: "Scooby-Doo", undercover: "Scrappy-Doo" },
            { civilian: "Dexter", undercover: "Dee Dee" },
            { civilian: "Johnny Bravo", undercover: "Samurai Jack" },
            { civilian: "The Powerpuff Girls", undercover: "The Rowdyruff Boys" },
            { civilian: "Ben 10", undercover: "Generator Rex" },
            { civilian: "Finn", undercover: "Jake" },
            { civilian: "Mordecai", undercover: "Rigby" },
            { civilian: "Gumball", undercover: "Darwin" },
            { civilian: "Popeye", undercover: "Bluto" },
            { civilian: "Fred Flintstone", undercover: "George Jetson" },
            { civilian: "Woody Woodpecker", undercover: "Road Runner" },
            { civilian: "Pink Panther", undercover: "Inspector Clouseau" },
            { civilian: "Garfield", undercover: "Heathcliff" },
            { civilian: "Dennis the Menace", undercover: "Calvin" },
            { civilian: "Bart Simpson", undercover: "Eric Cartman" },
            { civilian: "Homer Simpson", undercover: "Peter Griffin" },
            { civilian: "Stewie Griffin", undercover: "Brian Griffin" },
            { civilian: "Shaggy", undercover: "Scooby" },
            { civilian: "Velma", undercover: "Daphne" },
            { civilian: "Courage the Cowardly Dog", undercover: "Eustace Bagge" },
            { civilian: "Ed", undercover: "Edd" },
            { civilian: "Buttercup", undercover: "Blossom" },
            { civilian: "Bubbles", undercover: "Buttercup" },
            { civilian: "Dora the Explorer", undercover: "Diego" },
            { civilian: "Phineas", undercover: "Ferb" },
            { civilian: "Perry the Platypus", undercover: "Dr. Doofenshmirtz" },
            { civilian: "Timmy Turner", undercover: "Jimmy Neutron" },
            { civilian: "Cosmo", undercover: "Wanda" },
            { civilian: "Danny Phantom", undercover: "Jake Long" },
            { civilian: "Kim Possible", undercover: "Ron Stoppable" },
            { civilian: "Aang", undercover: "Korra" },
            { civilian: "Zuko", undercover: "Azula" },
            { civilian: "Sokka", undercover: "Katara" },
            { civilian: "Toph", undercover: "Bumi" },
            { civilian: "Robin", undercover: "Beast Boy" },
            { civilian: "Raven", undercover: "Starfire" },
            { civilian: "Cyborg", undercover: "Robin" },
            { civilian: "Oggy", undercover: "Jack" },
            { civilian: "Winnie the Pooh", undercover: "Paddington Bear" },
            { civilian: "Tigger", undercover: "Piglet" },
            { civilian: "Elmer Fudd", undercover: "Yosemite Sam" },
            { civilian: "Tweety", undercover: "Sylvester" },
            { civilian: "Tasmanian Devil", undercover: "Wile E. Coyote" },
            { civilian: "Peppa Pig", undercover: "George Pig" },
            { civilian: "Chhota Bheem", undercover: "Mighty Raju" },
            { civilian: "Shinchan", undercover: "Doraemon" },
            { civilian: "Nobita", undercover: "Shinchan" },
            { civilian: "Pikachu", undercover: "Charizard" },
            { civilian: "Ash Ketchum", undercover: "Goku" },
            { civilian: "Goku", undercover: "Vegeta" },
            { civilian: "Naruto", undercover: "Sasuke" },
            { civilian: "Luffy", undercover: "Zoro" },
            { civilian: "Elsa", undercover: "Anna" },
            { civilian: "Simba", undercover: "Mufasa" },
            { civilian: "Woody", undercover: "Buzz Lightyear" },
            { civilian: "Shrek", undercover: "Donkey" },
            { civilian: "Lightning McQueen", undercover: "Mater" },
            { civilian: "Nemo", undercover: "Dory" },
            { civilian: "Wall-E", undercover: "EVE" },
            { civilian: "Ratatouille", undercover: "Linguini" },
            { civilian: "Rapunzel", undercover: "Moana" },
            { civilian: "Stitch", undercover: "Lilo" },
            { civilian: "Bambi", undercover: "Dumbo" },
            { civilian: "Peter Pan", undercover: "Captain Hook" },
            { civilian: "Aladdin", undercover: "Genie" },
            { civilian: "Mowgli", undercover: "Baloo" },
            { civilian: "Tarzan", undercover: "Mowgli" },
            { civilian: "Cinderella", undercover: "Snow White" },
            { civilian: "Belle", undercover: "Ariel" },
            { civilian: "Jasmine", undercover: "Pocahontas" },
            { civilian: "Mulan", undercover: "Merida" },
            { civilian: "Jack Skellington", undercover: "Oogie Boogie" },
            { civilian: "Sulley", undercover: "Mike Wazowski" },
            { civilian: "Mr. Incredible", undercover: "Elastigirl" },
            { civilian: "Dash", undercover: "Violet" },
            { civilian: "Hiro Hamada", undercover: "Baymax" },
            { civilian: "Ralph", undercover: "Vanellope" },
            { civilian: "Judy Hopps", undercover: "Nick Wilde" },
            { civilian: "Po", undercover: "Tigress" },
            { civilian: "Hiccup", undercover: "Toothless" },
            { civilian: "Skipper", undercover: "King Julien" },
            { civilian: "Oggy", undercover: "Cockroaches" },
            { civilian: "Mr. Bean", undercover: "Teddy" },
            { civilian: "Inspector Gadget", undercover: "Penny" },
            { civilian: "ThunderCats", undercover: "He-Man" },
            { civilian: "Optimus Prime", undercover: "Bumblebee" },
            { civilian: "Megatron", undercover: "Starscream" },
            { civilian: "Voltron", undercover: "Power Rangers" },
            { civilian: "Captain Planet", undercover: "The Planeteers" },
            { civilian: "Swat Kats", undercover: "Biker Mice" },
            { civilian: "Teenage Mutant Ninja Turtles", undercover: "Power Rangers" },
            { civilian: "Leonardo", undercover: "Raphael" },
            { civilian: "Michelangelo", undercover: "Donatello" },
            { civilian: "Jem", undercover: "Barbie" },
            { civilian: "He-Man", undercover: "She-Ra" },
            { civilian: "Chilly Willy", undercover: "Pingu" }
        ]
    }
};

// ==================== GAME STATE ====================
const GameState = {
    // Game configuration
    playerCount: 4,
    selectedTopic: null,
    
    // Players
    players: [], // Array of { name, role, word, eliminated, hasRevealed }
    playerNames: [],
    savedNames: [], // Retain entered names across screen navigations
    
    // Card reveal
    availableCards: [],
    currentCardIndex: null,
    revealedCount: 0,
    
    // Gameplay
    currentRound: 1,
    currentTurnIndex: 0,
    turnOrder: [],
    
    // Voting
    votes: {}, // playerName -> votedForName
    currentVoterIndex: 0,
    
    // Words
    civilianWord: "",
    mrWhiteWord: "",
    
    // Game status
    gamePhase: "setup", // setup, reveal, playing, voting, gameover
    winner: null, // "civilians", "mrwhite"
    mrWhitePlayer: null,
    
    // Reset state for new game
    reset() {
        this.playerCount = 4;
        this.selectedTopic = null;
        this.players = [];
        this.playerNames = [];
        this.savedNames = [];
        this.availableCards = [];
        this.currentCardIndex = null;
        this.revealedCount = 0;
        this.currentRound = 1;
        this.currentTurnIndex = 0;
        this.turnOrder = [];
        this.votes = {};
        this.currentVoterIndex = 0;
        this.civilianWord = "";
        this.mrWhiteWord = "";
        this.gamePhase = "setup";
        this.winner = null;
        this.mrWhitePlayer = null;
    }
};

// ==================== UTILITY FUNCTIONS ====================
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function getActivePlayers() {
    return GameState.players.filter(p => !p.eliminated);
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Hide scoreboard container on non-gameover screens
    if (screenId !== 'game-over-screen') {
        const scoreboard = document.getElementById('cumulative-scoreboard-container');
        if (scoreboard) {
            scoreboard.style.display = 'none';
        }
    }
    
    document.getElementById(screenId).classList.add('active');
}

// Prevent cheating via back navigation
function preventBackNavigation() {
    history.pushState(null, null, location.href);
    window.onpopstate = function() {
        history.go(1);
    };
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', async () => {
    await fetchConfig();
    initializeApp();
    preventBackNavigation();
});

function initializeApp() {
    // Game Selection screen
    const selectMrWhiteBtn = document.getElementById('select-mrwhite-btn');
    if (selectMrWhiteBtn) {
        selectMrWhiteBtn.addEventListener('click', () => {
            setGameMode('mrwhite');
            showScreen('welcome-screen');
        });
    }
    
    const selectRajaRaniBtn = document.getElementById('select-rajarani-btn');
    if (selectRajaRaniBtn) {
        selectRajaRaniBtn.addEventListener('click', () => {
            setGameMode('rajarani');
            showScreen('welcome-screen');
        });
    }
    
    const backToGameSelect = document.getElementById('back-to-game-select');
    if (backToGameSelect) {
        backToGameSelect.addEventListener('click', () => {
            GameState.fullReset();
            showScreen('game-select-screen');
        });
    }

    // Welcome screen
    const startOfflineBtn = document.getElementById('start-offline-btn');
    if (startOfflineBtn) {
        startOfflineBtn.addEventListener('click', () => {
            isOnline = false;
            showScreen('setup-screen');
            initializeSetupScreen();
        });
    }
    
    const startOnlineBtn = document.getElementById('start-online-btn');
    if (startOnlineBtn) {
        startOnlineBtn.addEventListener('click', () => {
            const url = localStorage.getItem('supabase_url');
            const key = localStorage.getItem('supabase_key');
            if (!url || !key) {
                showScreen('online-setup-screen');
                loadSupabaseCredentials();
            } else {
                showScreen('online-lobby-screen');
                loadSupabaseCredentials();
            }
        });
    }

    // Online Setup screen
    document.getElementById('back-from-setup').addEventListener('click', () => {
        showScreen('welcome-screen');
    });
    
    document.getElementById('save-setup-btn').addEventListener('click', saveSupabaseCredentials);
    
    // Online Lobby screen
    document.getElementById('back-from-lobby').addEventListener('click', () => {
        showScreen('welcome-screen');
    });
    
    document.getElementById('reset-api-btn').addEventListener('click', () => {
        showScreen('online-setup-screen');
        loadSupabaseCredentials();
    });
    
    document.getElementById('join-online-btn').addEventListener('click', connectToOnlineRoom);
    
    // Room screen
    document.getElementById('leave-room-btn').addEventListener('click', leaveOnlineRoom);
    document.getElementById('start-online-game-btn').addEventListener('click', startOnlineGame);
    
    const copyLinkBtn = document.getElementById('copy-link-btn');
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', copyRoomJoinLink);
    }
    
    // Word reveal cover tap
    const revealCover = document.getElementById('word-reveal-cover');
    if (revealCover) {
        revealCover.addEventListener('click', () => {
            revealCover.classList.add('revealed');
            setTimeout(() => {
                revealCover.style.display = 'none';
            }, 300);
        });
    }
    
    // Setup screen
    document.getElementById('decrease-players').addEventListener('click', () => {
        if (GameState.playerCount > 3) {
            GameState.playerCount--;
            updatePlayerCountDisplay();
        }
    });
    
    document.getElementById('increase-players').addEventListener('click', () => {
        if (GameState.playerCount < 12) {
            GameState.playerCount++;
            updatePlayerCountDisplay();
        }
    });
    
    document.getElementById('back-to-welcome').addEventListener('click', () => {
        showScreen('welcome-screen');
    });
    
    document.getElementById('continue-to-names').addEventListener('click', () => {
        if (GameState.selectedGame === 'mrwhite' && !GameState.selectedTopic) {
            alert('Please select a topic!');
            return;
        }
        showScreen('names-screen');
        initializeNamesScreen();
    });
    
    // Names screen
    document.getElementById('back-to-setup').addEventListener('click', () => {
        // Save entered names before going back
        const inputs = document.querySelectorAll('#name-inputs input');
        inputs.forEach((input, i) => {
            GameState.savedNames[i] = input.value;
        });
        showScreen('setup-screen');
    });
    
    document.getElementById('start-card-reveal').addEventListener('click', startCardReveal);
    
    // Card selection
    document.getElementById('cancel-card-selection').addEventListener('click', () => {
        showScreen('card-reveal-screen');
    });
    
    // Role reveal
    document.getElementById('confirm-role').addEventListener('click', () => {
        if (isOnline) {
            confirmOnlineRoleViewed();
        } else {
            confirmRoleViewed();
        }
    });
    
    // Pass device
    document.getElementById('next-player-ready').addEventListener('click', () => {
        showScreen('card-reveal-screen');
        updateCardGrid();
    });
    
    // All revealed
    document.getElementById('start-gameplay').addEventListener('click', startGameplay);
    
    // Vote results
    document.getElementById('continue-after-vote').addEventListener('click', continueAfterVote);
    
    // Mr. White guess
    document.getElementById('submit-guess').addEventListener('click', () => {
        submitMrWhiteGuess();
    });
    document.getElementById('skip-guess').addEventListener('click', () => {
        if (isOnline) {
            sendBroadcast('SKIP_GUESS', {});
            showOnlineWaitingScreen('Skipping Guess', 'Notifying the host...');
        } else {
            endGame('civilians');
        }
    });
    
    // Game over
    document.getElementById('play-again').addEventListener('click', () => {
        if (isOnline) {
            if (isHost) {
                if (GameState.selectedGame === 'rajarani') {
                    sendBroadcast('RETURN_TO_LOBBY', { currentRound: GameState.currentRound + 1 });
                } else {
                    sendBroadcast('RETURN_TO_LOBBY', {});
                }
            }
        } else {
            if (GameState.selectedGame === 'rajarani') {
                startNextRajaRaniRound();
            } else {
                GameState.fullReset();
                showScreen('welcome-screen');
            }
        }
    });

    // Check if room param is in URL for auto-joining
    const urlParams = new URLSearchParams(window.location.search);
    const roomParam = urlParams.get('room');
    if (roomParam) {
        document.getElementById('online-room-code').value = roomParam.toUpperCase();
        isOnline = true;
        
        const url = localStorage.getItem('supabase_url');
        const key = localStorage.getItem('supabase_key');
        if (!url || !key) {
            showScreen('online-setup-screen');
            loadSupabaseCredentials();
        } else {
            showScreen('online-lobby-screen');
            loadSupabaseCredentials();
        }
    }
}

// ==================== SETUP SCREEN ====================
function initializeSetupScreen() {
    if (GameState.selectedGame === 'rajarani') {
        updateRolesPreview();
        updatePlayerCountDisplay();
        return;
    }
    // Populate topic grid
    const topicGrid = document.getElementById('topic-grid');
    topicGrid.innerHTML = '';
    
    Object.entries(WORD_DATABASE).forEach(([key, topic]) => {
        const btn = document.createElement('button');
        btn.className = 'topic-btn';
        btn.textContent = topic.name;
        btn.dataset.topic = key;
        
        btn.addEventListener('click', () => {
            document.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            GameState.selectedTopic = key;
        });
        
        topicGrid.appendChild(btn);
    });
    
    updatePlayerCountDisplay();
}

function updatePlayerCountDisplay() {
    document.getElementById('player-count').textContent = GameState.playerCount;
    if (GameState.selectedGame === 'rajarani') {
        updateRolesPreview();
    }
}

// ==================== NAMES SCREEN ====================
function initializeNamesScreen() {
    // Save any currently entered names before rebuilding
    const existingInputs = document.querySelectorAll('#name-inputs input');
    if (existingInputs.length > 0) {
        existingInputs.forEach((input, i) => {
            GameState.savedNames[i] = input.value;
        });
    }

    const container = document.getElementById('name-inputs');
    container.innerHTML = '';
    
    for (let i = 0; i < GameState.playerCount; i++) {
        const group = document.createElement('div');
        group.className = 'name-input-group';
        const savedValue = GameState.savedNames[i] || '';
        group.innerHTML = `
            <span>${i + 1}.</span>
            <input type="text" placeholder="Player ${i + 1}" data-index="${i}" maxlength="15" value="${savedValue}">
        `;
        container.appendChild(group);
    }
    
    // Focus the first empty input, or the first input
    const firstEmpty = Array.from(container.querySelectorAll('input')).find(inp => !inp.value);
    (firstEmpty || container.querySelector('input')).focus();
}

// ==================== CARD REVEAL ====================
function startCardReveal() {
    // Validate names
    const inputs = document.querySelectorAll('#name-inputs input');
    const names = [];
    
    inputs.forEach(input => {
        const name = input.value.trim() || `Player ${parseInt(input.dataset.index) + 1}`;
        names.push(name);
    });
    
    // Check for duplicate names
    const uniqueNames = new Set(names);
    if (uniqueNames.size !== names.length) {
        alert('Please ensure all player names are unique!');
        return;
    }
    
    GameState.playerNames = names;
    
    if (GameState.selectedGame === 'mrwhite') {
        // Select random word pair from topic
        const topic = WORD_DATABASE[GameState.selectedTopic];
        const shuffledPairs = shuffleArray([...topic.pairs]);
        
        // Use the same pair - civilians get one word, Mr. White gets the similar word
        const mainPair = shuffledPairs[0];
        GameState.civilianWord = mainPair.civilian;      // e.g., "Coffee"
        GameState.mrWhiteWord = mainPair.undercover;     // e.g., "Tea" (similar word)
    }
    
    // Assign roles
    assignRoles();
    
    // Initialize card reveal
    GameState.availableCards = Array(GameState.playerCount).fill(false);
    GameState.revealedCount = 0;
    GameState.gamePhase = "reveal";
    
    showScreen('card-reveal-screen');
    initializeCardGrid();
}

function assignRoles() {
    if (GameState.selectedGame === 'rajarani') {
        const count = GameState.playerCount;
        const rolesList = getRolesForCount(count);
        const shuffledRoles = shuffleArray(rolesList);
        
        GameState.players = GameState.playerNames.map((name, index) => {
            const roleObj = shuffledRoles[index];
            let wordText = roleObj.name;
            if (roleObj.key === 'raja') wordText += " (+1000 pts)";
            else if (roleObj.key === 'rani') wordText += " (+500 pts)";
            else if (roleObj.key === 'minister') wordText += " (+250 pts)";
            else if (roleObj.key === 'police') wordText += " (Find the Thief)";
            else if (roleObj.key === 'thief') wordText += " (+100 pts if uncaught)";
            else if (roleObj.key === 'neutral') wordText += " (+0 pts)";
            
            return {
                name,
                role: roleObj.key,
                roleName: roleObj.name,
                word: wordText,
                eliminated: false,
                hasRevealed: false,
                score: 0
            };
        });
        
        GameState.mrWhitePlayer = GameState.players.find(p => p.role === 'thief');
    } else {
        // Create role distribution
        const roles = [];
        
        // Add Mr. White
        roles.push('mrwhite');
        
        // Fill rest with civilians
        while (roles.length < GameState.playerCount) {
            roles.push('civilian');
        }
        
        // Shuffle roles
        const shuffledRoles = shuffleArray(roles);
        
        // Create player objects
        GameState.players = GameState.playerNames.map((name, index) => {
            const role = shuffledRoles[index];
            let word = "";
            
            if (role === 'civilian') {
                word = GameState.civilianWord;
            } else if (role === 'mrwhite') {
                word = GameState.mrWhiteWord;
            }
            
            return {
                name,
                role,
                word,
                eliminated: false,
                hasRevealed: false
            };
        });
        
        // Store Mr. White reference
        GameState.mrWhitePlayer = GameState.players.find(p => p.role === 'mrwhite');
    }
}

function initializeCardGrid() {
    const cardGrid = document.getElementById('card-grid');
    cardGrid.innerHTML = '';
    
    for (let i = 0; i < GameState.playerCount; i++) {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.dataset.index = i;
        
        card.addEventListener('click', () => selectCard(i));
        cardGrid.appendChild(card);
    }
    
    updateCardInstruction();
}

function updateCardGrid() {
    const cards = document.querySelectorAll('.game-card');
    cards.forEach((card, index) => {
        if (GameState.availableCards[index]) {
            card.classList.add('taken');
        } else {
            card.classList.remove('taken');
        }
    });
    updateCardInstruction();
}

function updateCardInstruction() {
    const remaining = GameState.playerCount - GameState.revealedCount;
    document.getElementById('card-instruction').textContent = 
        `${remaining} card${remaining !== 1 ? 's' : ''} remaining. Tap a card to reveal your role.`;
}

function selectCard(cardIndex) {
    if (GameState.availableCards[cardIndex]) {
        return; // Card already taken
    }
    
    GameState.currentCardIndex = cardIndex;
    showScreen('name-entry-screen');
    populateNameButtons();
}

function populateNameButtons() {
    const container = document.getElementById('available-names');
    container.innerHTML = '';
    
    GameState.players.forEach((player, index) => {
        const btn = document.createElement('button');
        btn.className = 'name-btn';
        btn.textContent = player.name;
        
        if (player.hasRevealed) {
            btn.classList.add('taken');
        } else {
            btn.addEventListener('click', () => revealRole(index));
        }
        
        container.appendChild(btn);
    });
}

function revealRole(playerIndex) {
    const player = GameState.players[playerIndex];
    
    if (player.hasRevealed) {
        return;
    }
    
    // Mark card as taken
    GameState.availableCards[GameState.currentCardIndex] = true;
    player.hasRevealed = true;
    GameState.revealedCount++;
    
    // Show only the word (no role)
    document.getElementById('player-name-display').textContent = player.name;
    const wordDisplay = document.getElementById('word-display');
    wordDisplay.textContent = player.word;
    wordDisplay.style.display = 'block';
    
    showScreen('role-reveal-screen');
}

function confirmRoleViewed() {
    if (GameState.revealedCount >= GameState.playerCount) {
        // All cards revealed
        showScreen('all-revealed-screen');
    } else {
        // Show pass device screen
        const remaining = GameState.playerCount - GameState.revealedCount;
        document.getElementById('cards-remaining').textContent = 
            `${remaining} player${remaining !== 1 ? 's' : ''} still need to see their word`;
        showScreen('pass-device-screen');
    }
}

// ==================== GAMEPLAY ====================
function startGameplay() {
    GameState.gamePhase = "voting";
    // Go directly to voting
    startVoting();
}

function updateGameplayUI() {
    document.getElementById('current-round').textContent = GameState.currentRound;
    
    const activePlayers = getActivePlayers();
    const turnOrder = GameState.turnOrder.filter(p => !p.eliminated);
    
    if (turnOrder.length === 0) {
        // Re-shuffle for new round
        GameState.turnOrder = shuffleArray([...activePlayers]);
        GameState.currentTurnIndex = 0;
    }
    
    const currentPlayer = GameState.turnOrder[GameState.currentTurnIndex];
    
    if (currentPlayer && !currentPlayer.eliminated) {
        document.getElementById('current-player-turn').textContent = currentPlayer.name;
    }
    
    // Update player order display
    const orderContainer = document.getElementById('player-order');
    orderContainer.innerHTML = '';
    
    GameState.turnOrder.forEach((player, index) => {
        const chip = document.createElement('div');
        chip.className = 'player-chip';
        chip.textContent = player.name;
        
        if (player.eliminated) {
            chip.classList.add('eliminated');
        } else if (index < GameState.currentTurnIndex) {
            chip.classList.add('done');
        } else if (index === GameState.currentTurnIndex) {
            chip.classList.add('current');
        }
        
        orderContainer.appendChild(chip);
    });
    
    // Show/hide voting button - only after every 2 rounds
    const startVotingBtn = document.getElementById('start-voting');
    const isRoundComplete = GameState.currentTurnIndex >= GameState.turnOrder.length - 1;
    const isVotingRound = GameState.currentRound % 2 === 0;
    
    if (isRoundComplete && isVotingRound) {
        startVotingBtn.style.display = 'block';
        startVotingBtn.textContent = 'Start Voting';
    } else if (isRoundComplete) {
        startVotingBtn.style.display = 'block';
        startVotingBtn.textContent = 'Next Round';
        startVotingBtn.className = 'btn btn-primary';
    } else {
        startVotingBtn.style.display = 'none';
    }
}

function nextTurn() {
    GameState.currentTurnIndex++;
    
    // Skip eliminated players
    while (GameState.currentTurnIndex < GameState.turnOrder.length && 
           GameState.turnOrder[GameState.currentTurnIndex].eliminated) {
        GameState.currentTurnIndex++;
    }
    
    if (GameState.currentTurnIndex >= GameState.turnOrder.length) {
        // Round complete
        document.getElementById('next-turn').style.display = 'none';
        updateGameplayUI();
        return;
    }
    
    updateGameplayUI();
}

// ==================== VOTING ====================
function startVoting() {
    GameState.gamePhase = "voting";
    
    if (GameState.selectedGame === 'rajarani') {
        document.getElementById('voting-instruction').textContent = 'Police must investigate offline, then select who they think is the Thief:';
        document.getElementById('voting-hint').textContent = 'Tap a player to accuse them.';
        showScreen('voting-screen');
        initializeRajaRaniVoting();
    } else {
        document.getElementById('voting-instruction').textContent = 'Discuss offline, then select who the group voted for:';
        document.getElementById('voting-hint').textContent = 'Tap a player to eliminate them';
        showScreen('voting-screen');
        initializeVoting();
    }
}

function initializeVoting() {
    const container = document.getElementById('vote-options');
    container.innerHTML = '';
    
    const activePlayers = getActivePlayers();
    
    activePlayers.forEach(player => {
        const btn = document.createElement('button');
        btn.className = 'vote-btn';
        btn.innerHTML = `<span>${player.name}</span>`;
        btn.dataset.player = player.name;
        
        btn.addEventListener('click', () => eliminatePlayer(player.name));
        container.appendChild(btn);
    });
}

function eliminatePlayer(playerName) {
    // Find and eliminate the player
    const player = GameState.players.find(p => p.name === playerName);
    if (!player) return;
    
    player.eliminated = true;
    
    // Show result
    const resultContent = document.getElementById('vote-result-content');
    
    if (player.role === 'mrwhite') {
        // Mr. White was voted out! Give them a chance to guess
        resultContent.innerHTML = `
            <div class="result-icon">🎯</div>
            <h2>You Found Them!</h2>
            <p class="eliminated-name">${playerName}</p>
            <p class="result-message">has the <strong>DIFFERENT WORD!</strong></p>
            <p class="result-sub">But they get one chance to guess your word...</p>
        `;
        document.getElementById('continue-after-vote').textContent = 'Let Them Guess';
    } else {
        // Wrong person eliminated
        resultContent.innerHTML = `
            <div class="result-icon">❌</div>
            <h2>Wrong Person!</h2>
            <p class="eliminated-name">${playerName}</p>
            <p class="result-message">had the <strong>SAME WORD</strong> as you!</p>
            <p class="result-sub">The person with the different word is still playing...</p>
        `;
        document.getElementById('continue-after-vote').textContent = 'Continue Voting';
    }
    
    showScreen('vote-results-screen');
}

function continueAfterVote() {
    if (isOnline) {
        if (GameState.selectedGame === 'rajarani') {
            if (!isHost) return;
            endRajaRaniOnlineGame();
            return;
        }
        if (!isHost) return;
        
        const mrWhite = GameState.mrWhitePlayer;
        const activePlayers = getActivePlayers();
        
        if (mrWhite.eliminated) {
            sendBroadcast('CONTINUE_GAME', { nextAction: 'guess' });
            handleOnlineContinueGame({ nextAction: 'guess' });
            return;
        }
        
        if (activePlayers.length <= 2) {
            endOnlineGame('mrwhite');
            return;
        }
        
        sendBroadcast('CONTINUE_GAME', { nextAction: 'vote' });
        startOnlineVoting();
    } else {
        if (GameState.selectedGame === 'rajarani') {
            showRajaRaniScoreboard();
            return;
        }
        const mrWhite = GameState.mrWhitePlayer;
        const activePlayers = getActivePlayers();
        
        // Check if Mr. White was eliminated
        if (mrWhite.eliminated) {
            // Give Mr. White a chance to guess
            showMrWhiteGuess();
            return;
        }
        
        // Check if only Mr. White is left (Mr. White wins)
        if (activePlayers.length <= 1) {
            endGame('mrwhite');
            return;
        }
        
        // Check if only 2 players left (Mr. White wins)
        if (activePlayers.length <= 2) {
            endGame('mrwhite');
            return;
        }
        
        // Continue voting
        startVoting();
    }
}

// ==================== MR. WHITE GUESS ====================
function showMrWhiteGuess() {
    document.getElementById('mrwhite-name').textContent = GameState.mrWhitePlayer.name;
    document.getElementById('guess-input').value = '';
    showScreen('mrwhite-guess-screen');
}

function submitMrWhiteGuess() {
    const guessInput = document.getElementById('guess-input');
    const guess = guessInput.value.trim();
    
    if (!guess) {
        alert('Please enter a guess!');
        return;
    }
    
    if (isOnline) {
        sendBroadcast('SUBMIT_GUESS', { guess: guess });
        showOnlineWaitingScreen('Submitting Guess', 'Submitting your guess to the host...');
    } else {
        const civilianWord = GameState.civilianWord.toLowerCase();
        if (guess.toLowerCase() === civilianWord) {
            endGame('mrwhite');
        } else {
            endGame('civilians');
        }
    }
}

// ==================== GAME OVER ====================
function endGame(winner) {
    GameState.gamePhase = "gameover";
    GameState.winner = winner;
    
    const announcement = document.getElementById('winner-announcement');
    
    if (winner === 'civilians') {
        announcement.innerHTML = `
            <div class="winner-icon">🎉</div>
            <h2>Civilians Win!</h2>
            <p>Mr. White has been defeated!</p>
        `;
    } else {
        announcement.innerHTML = `
            <div class="winner-icon">🎭</div>
            <h2>Mr. White Wins!</h2>
            <p>${GameState.mrWhitePlayer.name} has outsmarted everyone!</p>
        `;
    }
    
    // Show game summary
    const summary = document.getElementById('game-summary');
    summary.innerHTML = '<h3>Player Roles</h3>';
    
    GameState.players.forEach(player => {
        const roleClass = player.role;
        const roleLabel = player.role === 'mrwhite' ? 'Mr. White' : 'Civilian';
        
        summary.innerHTML += `
            <div class="summary-item">
                <span>${player.name}</span>
                <span class="role-badge ${roleClass}">${roleLabel}</span>
            </div>
        `;
    });
    
    summary.innerHTML += `
        <div class="summary-item">
            <span>Civilian Word:</span>
            <strong>${GameState.civilianWord}</strong>
        </div>
        <div class="summary-item">
            <span>Mr. White's Word:</span>
            <strong>${GameState.mrWhiteWord}</strong>
        </div>
    `;
    
    showScreen('game-over-screen');
}

// ==================== PREVENT CHEATING ====================
// Disable context menu
document.addEventListener('contextmenu', e => e.preventDefault());

// Warn on page refresh during game
window.addEventListener('beforeunload', (e) => {
    if (isOnline && supabaseChannel) {
        if (isHost) {
            sendBroadcast('ROOM_TERMINATED', {});
        } else {
            sendBroadcast('LEAVE', { name: myPlayerName });
        }
    }
    if (!isOnline && GameState.gamePhase !== 'setup' && GameState.gamePhase !== 'gameover') {
        e.preventDefault();
        e.returnValue = '';
    }
});

// ==================== SUPABASE MULTIPLAYER ====================
let supabaseClient = null;
let supabaseChannel = null;
let clientId = Math.random().toString(36).substring(2, 15);
let isOnline = false;
let isHost = false;
let myPlayerName = "";
let roomCode = "";
let onlinePlayers = []; // { clientId, name, isHost, isReady }
let onlineVotes = {}; // voterName -> votedForName

function obfuscateWord(word, key) {
    let result = '';
    const cleanWord = word.trim();
    const cleanKey = key.trim().toLowerCase();
    for (let i = 0; i < cleanWord.length; i++) {
        const charCode = cleanWord.charCodeAt(i);
        const keyCode = cleanKey.charCodeAt(i % cleanKey.length) || 0;
        result += String.fromCharCode(charCode ^ keyCode);
    }
    return btoa(unescape(encodeURIComponent(result)));
}

function deobfuscateWord(obfuscated, key) {
    try {
        const raw = decodeURIComponent(escape(atob(obfuscated)));
        let result = '';
        const cleanKey = key.trim().toLowerCase();
        for (let i = 0; i < raw.length; i++) {
            const charCode = raw.charCodeAt(i);
            const keyCode = cleanKey.charCodeAt(i % cleanKey.length) || 0;
            result += String.fromCharCode(charCode ^ keyCode);
        }
        return result;
    } catch (e) {
        return "";
    }
}

function loadSupabaseCredentials() {
    const url = localStorage.getItem('supabase_url') || '';
    const key = localStorage.getItem('supabase_key') || '';
    
    document.getElementById('supabase-url').value = url;
    document.getElementById('supabase-key').value = key;
}

function saveSupabaseCredentials() {
    const urlInput = document.getElementById('supabase-url');
    const keyInput = document.getElementById('supabase-key');
    
    const url = urlInput.value.trim();
    const key = keyInput.value.trim();
    
    if (!url || !key) {
        alert('Please fill in both the URL and Key fields.');
        return;
    }
    
    localStorage.setItem('supabase_url', url);
    localStorage.setItem('supabase_key', key);
    
    // Show lobby screen
    showScreen('online-lobby-screen');
}

function connectToOnlineRoom() {
    const nameInput = document.getElementById('online-player-name');
    const codeInput = document.getElementById('online-room-code');
    
    myPlayerName = nameInput.value.trim();
    const enteredCode = codeInput.value.trim().toUpperCase();
    
    if (!myPlayerName) {
        alert('Please enter your name!');
        return;
    }
    
    const url = localStorage.getItem('supabase_url');
    const key = localStorage.getItem('supabase_key');
    
    if (!url || !key) {
        alert('Credentials missing. Please configure Supabase settings.');
        showScreen('online-setup-screen');
        return;
    }
    
    if (!supabaseClient) {
        try {
            const { createClient } = supabase;
            supabaseClient = createClient(url, key);
        } catch (e) {
            alert('Failed to initialize Supabase client. Check your settings.');
            console.error(e);
            return;
        }
    }
    
    isOnline = true;
    
    if (enteredCode) {
        isHost = false;
        roomCode = enteredCode;
    } else {
        isHost = true;
        roomCode = generateRoomCode();
    }
    
    document.getElementById('room-code-display').textContent = roomCode;
    document.getElementById('room-connection-status').textContent = 'Connecting...';
    document.getElementById('room-connection-status').className = 'status-connecting';
    
    showScreen('room-screen');
    
    if (isHost) {
        document.getElementById('host-controls').style.display = 'block';
        document.getElementById('client-controls').style.display = 'none';
        initializeOnlineTopicGrid();
        onlinePlayers = [{ clientId, name: myPlayerName, isHost: true, isReady: false }];
        updateLobbyPlayerList();
    } else {
        document.getElementById('host-controls').style.display = 'none';
        document.getElementById('client-controls').style.display = 'block';
        document.getElementById('client-wait-message').textContent = 'Waiting for Host to choose a topic and start...';
        onlinePlayers = [];
        updateLobbyPlayerList();
    }
    
    subscribeToRoomChannel();
}

function generateRoomCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let code = '';
    for (let i = 0; i < 4; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

function subscribeToRoomChannel() {
    if (supabaseChannel) {
        supabaseClient.removeChannel(supabaseChannel);
    }
    
    supabaseChannel = supabaseClient.channel('room-' + roomCode, {
        config: {
            broadcast: { self: true }
        }
    });
    
    supabaseChannel
        .on('broadcast', { event: 'game-event' }, handleBroadcastMessage)
        .subscribe((status) => {
            if (status === 'SUBSCRIBED') {
                document.getElementById('room-connection-status').textContent = 'Connected';
                document.getElementById('room-connection-status').className = 'status-connected';
                
                if (!isHost) {
                    sendBroadcast('JOIN', { clientId, name: myPlayerName });
                }
            } else if (status === 'CLOSED' || status === 'CHANNEL_ERROR') {
                document.getElementById('room-connection-status').textContent = 'Connection Error';
                document.getElementById('room-connection-status').className = 'status-disconnected';
            }
        });
}

function sendBroadcast(event, payload) {
    if (supabaseChannel) {
        supabaseChannel.send({
            type: 'broadcast',
            event: 'game-event',
            payload: {
                event,
                payload,
                senderId: clientId
            }
        });
    }
}

function handleBroadcastMessage({ payload: msg }) {
    if (!msg || !msg.event) return;
    
    const { event, payload, senderId } = msg;
    
    switch (event) {
        case 'JOIN':
            if (isHost) {
                const nameExists = onlinePlayers.some(p => p.name.toLowerCase() === payload.name.toLowerCase());
                if (nameExists) {
                    sendBroadcast('JOIN_REJECT', { targetClientId: payload.clientId, reason: 'Name already taken!' });
                    return;
                }
                onlinePlayers.push({
                    clientId: payload.clientId,
                    name: payload.name,
                    isHost: false,
                    isReady: false
                });
                broadcastLobbyUpdate();
            }
            break;
            
        case 'JOIN_REJECT':
            if (payload.targetClientId === clientId) {
                alert('Join rejected: ' + payload.reason);
                leaveOnlineRoom();
            }
            break;
            
        case 'LOBBY_UPDATE':
            if (!isHost) {
                onlinePlayers = payload.players;
                GameState.selectedTopic = payload.selectedTopic;
                
                if (payload.game) {
                    GameState.selectedGame = payload.game;
                    setGameMode(payload.game);
                }
                
                if (GameState.selectedGame === 'mrwhite') {
                    if (GameState.selectedTopic) {
                        const topicName = WORD_DATABASE[GameState.selectedTopic].name;
                        document.getElementById('client-wait-message').textContent = `Topic selected: ${topicName}. Waiting for Host to start...`;
                    } else {
                        document.getElementById('client-wait-message').textContent = 'Waiting for Host to choose a topic...';
                    }
                } else {
                    document.getElementById('client-wait-message').textContent = 'Waiting for Host to start Raja Rani...';
                }
            }
            updateLobbyPlayerList();
            break;
            
        case 'START_GAME':
            handleOnlineStartGame(payload);
            break;
            
        case 'PLAYER_READY':
            if (isHost) {
                const player = onlinePlayers.find(p => p.name === payload.name);
                if (player) {
                    player.isReady = true;
                    broadcastLobbyUpdate();
                    
                    const allReady = onlinePlayers.every(p => p.isReady);
                    if (allReady) {
                        sendBroadcast('ALL_READY', {});
                    }
                }
            }
            break;
            
        case 'ALL_READY':
            startOnlineVoting();
            break;
            
        case 'CAST_VOTE':
            if (isHost) {
                if (!payload.votedFor) {
                    delete onlineVotes[payload.voter];
                } else {
                    onlineVotes[payload.voter] = payload.votedFor;
                }
                broadcastVoteTally();
                
                const activeOnlineNames = GameState.players
                    .filter(p => !p.eliminated)
                    .map(p => p.name);
                
                const voterCount = Object.keys(onlineVotes).filter(v => activeOnlineNames.includes(v)).length;
                
                if (voterCount >= activeOnlineNames.length) {
                    tallyOnlineVotes();
                }
            }
            break;
            
        case 'VOTE_TALLY_UPDATE':
            updateOnlineVoteTallies(payload.votes);
            break;
            
        case 'VOTE_TIE':
            alert(`It's a tie between: ${payload.tiedPlayers.join(', ')}! Discuss and vote again.`);
            resetOnlineVoteUI();
            break;
            
        case 'PLAYER_ELIMINATED':
            showOnlineEliminationResult(payload);
            break;
            
        case 'CONTINUE_GAME':
            handleOnlineContinueGame(payload);
            break;
            
        case 'START_MRWHITE_GUESS':
            showOnlineMrWhiteGuessScreen(payload);
            break;
            
        case 'SUBMIT_GUESS':
            if (isHost) {
                handleMrWhiteGuessSubmission(payload.guess);
            }
            break;
            
        case 'SKIP_GUESS':
            if (isHost) {
                endOnlineGame('civilians');
            }
            break;
            
        case 'GAME_OVER':
            showOnlineGameOverScreen(payload);
            break;
            
        case 'RETURN_TO_LOBBY':
            if (GameState.selectedGame === 'rajarani') {
                returnOnlineRajaRaniToLobby(payload.currentRound);
            } else {
                returnOnlineToLobby();
            }
            break;
            
        case 'POLICE_ACCUSE':
            if (isHost) {
                GameState.rajaRaniAccused = payload.accusedName;
                tallyRajaRaniScores();
                const accusedObj = GameState.players.find(p => p.name === payload.accusedName);
                sendBroadcast('POLICE_ACCUSED', {
                    accusedName: payload.accusedName,
                    isCorrect: accusedObj.role === 'thief',
                    roles: GameState.players
                });
            }
            break;
            
        case 'POLICE_ACCUSED':
            if (!isHost) {
                GameState.players = payload.roles;
                GameState.rajaRaniAccused = payload.accusedName;
                showOnlineRajaRaniAccusedResult(payload.accusedName, payload.isCorrect);
            }
            break;
            
        case 'ROUND_END':
            if (!isHost) {
                GameState.players = payload.players;
                GameState.cumulativeScores = payload.cumulativeScores;
                GameState.scoreHistory = payload.scoreHistory;
                GameState.currentRound = payload.currentRound;
                showRajaRaniScoreboard();
            }
            break;
            
        case 'LEAVE':
            if (isHost) {
                onlinePlayers = onlinePlayers.filter(p => p.clientId !== senderId);
                broadcastLobbyUpdate();
            }
            break;
            
        case 'ROOM_TERMINATED':
            if (!isHost) {
                alert('The Host has left the room. The room has been terminated.');
                leaveOnlineRoom();
            }
            break;
    }
}

function broadcastLobbyUpdate() {
    if (isHost) {
        sendBroadcast('LOBBY_UPDATE', {
            players: onlinePlayers,
            selectedTopic: GameState.selectedTopic,
            game: GameState.selectedGame
        });
    }
}

function updateLobbyPlayerList() {
    const list = document.getElementById('lobby-player-list');
    list.innerHTML = '';
    
    onlinePlayers.forEach(player => {
        const item = document.createElement('div');
        item.className = 'lobby-player-item';
        if (player.clientId === clientId) {
            item.classList.add('is-me');
        }
        
        let badges = '';
        if (player.isHost) {
            badges += '<span class="host-badge" style="margin-left: 10px;">👑 Host</span>';
        }
        if (player.isReady) {
            badges += '<span class="ready-badge" style="margin-left: 10px;">✓ Ready</span>';
        }
        
        item.innerHTML = `
            <span>${player.name}</span>
            <div>${badges}</div>
        `;
        list.appendChild(item);
    });
    
    document.getElementById('joined-count').textContent = onlinePlayers.length;
    
    if (isOnline && GameState.selectedGame === 'rajarani') {
        updateOnlineRolesPreview();
    }
    
    if (isHost) {
        const startBtn = document.getElementById('start-online-game-btn');
        const needsTopic = GameState.selectedGame === 'mrwhite';
        if (onlinePlayers.length >= 3 && (!needsTopic || GameState.selectedTopic)) {
            startBtn.disabled = false;
            startBtn.textContent = 'Start Game';
        } else {
            startBtn.disabled = true;
            if (onlinePlayers.length < 3) {
                startBtn.textContent = 'Need 3+ Players';
            } else {
                startBtn.textContent = 'Select a Topic';
            }
        }
    }
}

function initializeOnlineTopicGrid() {
    const topicGrid = document.getElementById('online-topic-grid');
    topicGrid.innerHTML = '';
    
    Object.entries(WORD_DATABASE).forEach(([key, topic]) => {
        const btn = document.createElement('button');
        btn.className = 'topic-btn';
        btn.textContent = topic.name;
        btn.dataset.topic = key;
        
        if (GameState.selectedTopic === key) {
            btn.classList.add('selected');
        }
        
        btn.addEventListener('click', () => {
            document.querySelectorAll('#online-topic-grid .topic-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            GameState.selectedTopic = key;
            broadcastLobbyUpdate();
        });
        
        topicGrid.appendChild(btn);
    });
}

function startOnlineGame() {
    if (!isHost) return;
    
    if (GameState.selectedGame === 'rajarani') {
        const count = onlinePlayers.length;
        const rolesList = getRolesForCount(count);
        const shuffledRoles = shuffleArray(rolesList);
        
        const assignedPlayers = onlinePlayers.map((p, index) => {
            const roleObj = shuffledRoles[index];
            let wordText = roleObj.name;
            if (roleObj.key === 'raja') wordText += " (+1000 pts)";
            else if (roleObj.key === 'rani') wordText += " (+500 pts)";
            else if (roleObj.key === 'minister') wordText += " (+250 pts)";
            else if (roleObj.key === 'police') wordText += " (Find the Thief)";
            else if (roleObj.key === 'thief') wordText += " (+100 pts if uncaught)";
            else if (roleObj.key === 'neutral') wordText += " (+0 pts)";
            
            return {
                name: p.name,
                clientId: p.clientId,
                role: roleObj.key,
                roleName: roleObj.name,
                obfuscatedWord: obfuscateWord(wordText, p.name)
            };
        });
        
        onlinePlayers.forEach(p => p.isReady = false);
        
        sendBroadcast('START_GAME', {
            players: assignedPlayers,
            game: 'rajarani'
        });
    } else {
        const topic = WORD_DATABASE[GameState.selectedTopic];
        const shuffledPairs = shuffleArray([...topic.pairs]);
        const mainPair = shuffledPairs[0];
        
        const civilianWord = mainPair.civilian;
        const mrWhiteWord = mainPair.undercover;
        
        const playerNamesList = onlinePlayers.map(p => p.name);
        const shuffledNames = shuffleArray(playerNamesList);
        const mrWhiteName = shuffledNames[0];
        
        const assignedPlayers = onlinePlayers.map(p => {
            const role = p.name === mrWhiteName ? 'mrwhite' : 'civilian';
            const word = role === 'mrwhite' ? mrWhiteWord : civilianWord;
            return {
                name: p.name,
                clientId: p.clientId,
                role: role,
                obfuscatedWord: obfuscateWord(word, p.name)
            };
        });
        
        GameState.civilianWord = civilianWord;
        GameState.mrWhiteWord = mrWhiteWord;
        
        onlinePlayers.forEach(p => p.isReady = false);
        
        sendBroadcast('START_GAME', {
            players: assignedPlayers,
            civilianWordObfuscated: obfuscateWord(civilianWord, 'civilians_key'),
            mrWhiteWordObfuscated: obfuscateWord(mrWhiteWord, 'mrwhite_key'),
            game: 'mrwhite'
        });
    }
}

function handleOnlineStartGame(data) {
    const myDetails = data.players.find(p => p.clientId === clientId);
    if (!myDetails) {
        alert('Could not find my player details in starting game.');
        leaveOnlineRoom();
        return;
    }
    
    // Sync the selected game key
    if (data.game) {
        GameState.selectedGame = data.game;
    }
    
    const revealCover = document.getElementById('word-reveal-cover');
    if (revealCover) {
        revealCover.classList.remove('revealed');
        revealCover.style.display = 'flex';
    }
    
    const myWord = deobfuscateWord(myDetails.obfuscatedWord, myPlayerName);
    
    GameState.gamePhase = 'reveal';
    
    if (GameState.selectedGame === 'rajarani') {
        GameState.players = data.players.map(p => ({
            name: p.name,
            role: p.role,
            roleName: p.roleName || p.role,
            word: p.name === myPlayerName ? myWord : '',
            eliminated: false,
            hasRevealed: true
        }));
        
        GameState.mrWhitePlayer = GameState.players.find(p => p.role === 'thief');
    } else {
        GameState.players = data.players.map(p => ({
            name: p.name,
            role: p.role,
            word: p.name === myPlayerName ? myWord : '',
            eliminated: false,
            hasRevealed: true
        }));
        
        GameState.civilianWord = deobfuscateWord(data.civilianWordObfuscated, 'civilians_key');
        GameState.mrWhiteWord = deobfuscateWord(data.mrWhiteWordObfuscated, 'mrwhite_key');
        GameState.mrWhitePlayer = GameState.players.find(p => p.role === 'mrwhite');
    }
    
    document.getElementById('player-name-display').textContent = myPlayerName;
    document.getElementById('word-display').textContent = myWord;
    
    showScreen('role-reveal-screen');
}

function confirmOnlineRoleViewed() {
    sendBroadcast('PLAYER_READY', { name: myPlayerName });
    showOnlineWaitingScreen('Memorizing Words', 'Waiting for all players to memorize their words...');
}

function showOnlineWaitingScreen(title, message) {
    document.getElementById('waiting-title').textContent = title;
    document.getElementById('waiting-message').textContent = message;
    showScreen('waiting-screen');
}

function startOnlineVoting() {
    GameState.gamePhase = 'voting';
    onlineVotes = {};
    
    if (GameState.selectedGame === 'rajarani') {
        const myRole = GameState.players.find(p => p.name === myPlayerName)?.role;
        if (myRole === 'police') {
            document.getElementById('voting-instruction').textContent = 'You are the Police 👮! Investigate and accuse the Thief:';
            document.getElementById('voting-hint').textContent = 'Tap a player to make your final accusation.';
        } else {
            document.getElementById('voting-instruction').textContent = 'Police Investigation in progress...';
            document.getElementById('voting-hint').textContent = 'Waiting for the Police 👮 to make an accusation.';
        }
    } else {
        document.getElementById('voting-instruction').textContent = 'Cast your vote for who you think is the odd one out (Mr. White):';
        document.getElementById('voting-hint').textContent = 'Tap a player to vote. You can change your vote until everyone has voted.';
    }
    
    showScreen('voting-screen');
    initializeOnlineVotingUI();
}

function initializeOnlineVotingUI() {
    const container = document.getElementById('vote-options');
    container.innerHTML = '';
    
    const activePlayers = GameState.players.filter(p => !p.eliminated);
    
    if (GameState.selectedGame === 'rajarani') {
        const myRole = GameState.players.find(p => p.name === myPlayerName)?.role;
        if (myRole === 'police') {
            // Police gets buttons for all players who are not the police
            const candidates = activePlayers.filter(p => p.role !== 'police');
            candidates.forEach(player => {
                const btn = document.createElement('button');
                btn.className = 'vote-btn';
                btn.innerHTML = `<span>${player.name}</span>`;
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.vote-btn').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    sendBroadcast('POLICE_ACCUSE', { accusedName: player.name });
                });
                container.appendChild(btn);
            });
        } else {
            // Non-police see loading list
            const spinner = document.createElement('div');
            spinner.className = 'loading-spinner';
            spinner.style.margin = '15px auto';
            container.appendChild(spinner);
            
            activePlayers.forEach(player => {
                const item = document.createElement('div');
                item.className = 'lobby-player-item';
                item.style.justifyContent = 'center';
                item.style.marginBottom = '10px';
                item.innerHTML = `<span>${player.name}</span>`;
                container.appendChild(item);
            });
        }
        return;
    }
    
    activePlayers.forEach(player => {
        const btn = document.createElement('button');
        btn.className = 'vote-btn';
        btn.innerHTML = `
            <span>${player.name}</span>
            <span class="vote-tally-badge" id="tally-${player.name}">0</span>
        `;
        
        const isMeEliminated = GameState.players.find(p => p.name === myPlayerName)?.eliminated;
        if (!isMeEliminated) {
            btn.addEventListener('click', () => {
                const isAlreadySelected = btn.classList.contains('selected');
                document.querySelectorAll('.vote-btn').forEach(b => b.classList.remove('selected'));
                
                if (isAlreadySelected) {
                    sendBroadcast('CAST_VOTE', { voter: myPlayerName, votedFor: null });
                } else {
                    btn.classList.add('selected');
                    sendBroadcast('CAST_VOTE', { voter: myPlayerName, votedFor: player.name });
                }
            });
        } else {
            btn.style.cursor = 'not-allowed';
            btn.title = "You are eliminated and cannot vote.";
        }
        
        container.appendChild(btn);
    });
}

function broadcastVoteTally() {
    if (isHost) {
        sendBroadcast('VOTE_TALLY_UPDATE', { votes: onlineVotes });
    }
}

function updateOnlineVoteTallies(votes) {
    document.querySelectorAll('.vote-tally-badge').forEach(badge => {
        badge.textContent = '0';
        badge.classList.remove('has-votes');
    });
    
    const counts = {};
    Object.values(votes).forEach(votedFor => {
        counts[votedFor] = (counts[votedFor] || 0) + 1;
    });
    
    Object.entries(counts).forEach(([playerName, count]) => {
        const badge = document.getElementById(`tally-${playerName}`);
        if (badge) {
            badge.textContent = count;
            if (count > 0) {
                badge.classList.add('has-votes');
            }
        }
    });
}

function tallyOnlineVotes() {
    if (!isHost) return;
    
    const activePlayers = GameState.players.filter(p => !p.eliminated);
    const activeNames = activePlayers.map(p => p.name);
    
    const counts = {};
    activeNames.forEach(name => counts[name] = 0);
    
    Object.entries(onlineVotes).forEach(([voter, votedFor]) => {
        const isVoterActive = GameState.players.find(p => p.name === voter && !p.eliminated);
        if (isVoterActive && counts[votedFor] !== undefined) {
            counts[votedFor]++;
        }
    });
    
    let maxVotes = -1;
    let candidates = [];
    
    Object.entries(counts).forEach(([name, count]) => {
        if (count > maxVotes) {
            maxVotes = count;
            candidates = [name];
        } else if (count === maxVotes) {
            candidates.push(name);
        }
    });
    
    if (candidates.length > 1 && maxVotes > 0) {
        onlineVotes = {};
        sendBroadcast('VOTE_TIE', { tiedPlayers: candidates });
    } else if (candidates.length === 1 && maxVotes > 0) {
        const eliminatedName = candidates[0];
        const player = GameState.players.find(p => p.name === eliminatedName);
        player.eliminated = true;
        
        sendBroadcast('PLAYER_ELIMINATED', {
            name: eliminatedName,
            role: player.role
        });
    }
}

function resetOnlineVoteUI() {
    document.querySelectorAll('.vote-btn').forEach(b => b.classList.remove('selected'));
    document.querySelectorAll('.vote-tally-badge').forEach(badge => {
        badge.textContent = '0';
        badge.classList.remove('has-votes');
    });
    onlineVotes = {};
}

function showOnlineEliminationResult(data) {
    const player = GameState.players.find(p => p.name === data.name);
    if (player) {
        player.eliminated = true;
    }
    
    const resultContent = document.getElementById('vote-result-content');
    const continueBtn = document.getElementById('continue-after-vote');
    
    if (data.role === 'mrwhite') {
        resultContent.innerHTML = `
            <div class="result-icon">🎯</div>
            <h2>You Found Them!</h2>
            <p class="eliminated-name">${data.name}</p>
            <p class="result-message">has the <strong>DIFFERENT WORD!</strong></p>
            <p class="result-sub">But they get one chance to guess your word...</p>
        `;
        if (isHost) {
            continueBtn.textContent = 'Let Them Guess';
            continueBtn.style.display = 'block';
        } else {
            continueBtn.style.display = 'none';
        }
    } else {
        resultContent.innerHTML = `
            <div class="result-icon">❌</div>
            <h2>Wrong Person!</h2>
            <p class="eliminated-name">${data.name}</p>
            <p class="result-message">had the <strong>SAME WORD</strong> as you!</p>
            <p class="result-sub">The person with the different word is still playing...</p>
        `;
        if (isHost) {
            continueBtn.textContent = 'Continue Voting';
            continueBtn.style.display = 'block';
        } else {
            continueBtn.style.display = 'none';
        }
    }
    
    showScreen('vote-results-screen');
}

function handleOnlineContinueGame(data) {
    const action = data.nextAction;
    
    if (action === 'guess') {
        if (myPlayerName === GameState.mrWhitePlayer.name) {
            document.getElementById('mrwhite-name').textContent = myPlayerName;
            document.getElementById('guess-input').value = '';
            showScreen('mrwhite-guess-screen');
        } else {
            showOnlineWaitingScreen('Mr. White is Guessing', `${GameState.mrWhitePlayer.name} is guessing the civilian word...`);
        }
    } else if (action === 'vote') {
        startOnlineVoting();
    }
}

function handleMrWhiteGuessSubmission(guess) {
    if (!isHost) return;
    
    const civilianWord = GameState.civilianWord.toLowerCase();
    const correct = guess.trim().toLowerCase() === civilianWord;
    
    if (correct) {
        endOnlineGame('mrwhite', guess, true);
    } else {
        endOnlineGame('civilians', guess, false);
    }
}

function endOnlineGame(winner, guess = '', correct = false) {
    if (!isHost) return;
    
    sendBroadcast('GAME_OVER', {
        winner,
        guess,
        correct,
        players: GameState.players
    });
}

function showOnlineGameOverScreen(data) {
    GameState.gamePhase = "gameover";
    GameState.winner = data.winner;
    
    const announcement = document.getElementById('winner-announcement');
    const mrWhiteName = GameState.mrWhitePlayer.name;
    
    if (data.winner === 'civilians') {
        announcement.innerHTML = `
            <div class="winner-icon">🎉</div>
            <h2>Civilians Win!</h2>
            <p>Mr. White has been defeated!</p>
        `;
    } else {
        announcement.innerHTML = `
            <div class="winner-icon">🎭</div>
            <h2>Mr. White Wins!</h2>
            <p>${mrWhiteName} has outsmarted everyone!</p>
        `;
    }
    
    if (data.guess) {
        const resultLabel = data.correct ? 'correctly guessed' : 'incorrectly guessed';
        announcement.innerHTML += `<p style="font-size: 0.9rem; margin-top: 10px;">Mr. White ${resultLabel} the word: <strong>${data.guess}</strong></p>`;
    }
    
    const summary = document.getElementById('game-summary');
    summary.innerHTML = '<h3>Player Roles</h3>';
    
    data.players.forEach(player => {
        const roleClass = player.role;
        const roleLabel = player.role === 'mrwhite' ? 'Mr. White' : 'Civilian';
        
        summary.innerHTML += `
            <div class="summary-item">
                <span>${player.name}</span>
                <span class="role-badge ${roleClass}">${roleLabel}</span>
            </div>
        `;
    });
    
    summary.innerHTML += `
        <div class="summary-item">
            <span>Civilian Word:</span>
            <strong>${GameState.civilianWord}</strong>
        </div>
        <div class="summary-item">
            <span>Mr. White's Word:</span>
            <strong>${GameState.mrWhiteWord}</strong>
        </div>
    `;
    
    const playAgainBtn = document.getElementById('play-again');
    if (isHost) {
        playAgainBtn.textContent = 'Play Again (Host)';
        playAgainBtn.style.display = 'block';
    } else {
        playAgainBtn.style.display = 'none';
        summary.innerHTML += `<p style="text-align: center; color: var(--gray); font-style: italic; margin-top: 15px;">Waiting for Host to restart the game...</p>`;
    }
    
    showScreen('game-over-screen');
}

function returnOnlineToLobby() {
    GameState.players = [];
    GameState.civilianWord = "";
    GameState.mrWhiteWord = "";
    GameState.gamePhase = "setup";
    GameState.winner = null;
    GameState.mrWhitePlayer = null;
    
    onlinePlayers.forEach(p => p.isReady = false);
    
    showScreen('room-screen');
    updateLobbyPlayerList();
    
    if (isHost) {
        initializeOnlineTopicGrid();
    }
}

function leaveOnlineRoom() {
    if (supabaseChannel) {
        if (isHost) {
            sendBroadcast('ROOM_TERMINATED', {});
        } else {
            sendBroadcast('LEAVE', { name: myPlayerName });
        }
        supabaseClient.removeChannel(supabaseChannel);
        supabaseChannel = null;
    }
    
    isOnline = false;
    isHost = false;
    myPlayerName = "";
    roomCode = "";
    onlinePlayers = [];
    onlineVotes = {};
    
    GameState.reset();
    showScreen('welcome-screen');
}

function copyRoomJoinLink() {
    if (!roomCode) return;
    
    // Generate URL with room query parameter
    const url = window.location.origin + window.location.pathname + '?room=' + roomCode;
    
    // Copy to clipboard
    navigator.clipboard.writeText(url).then(() => {
        const copyBtn = document.getElementById('copy-link-btn');
        if (copyBtn) {
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '✅ Copied Link!';
            copyBtn.disabled = true;
            
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.disabled = false;
            }, 2000);
        }
    }).catch(err => {
        console.error('Failed to copy join link: ', err);
        // Fallback alert for local testing contexts (e.g. file:// scheme)
        alert(`Join Link (Copy from here):\n${url}`);
    });
}

// ==================== RAJA RANI FUNCTIONS ====================
const NEUTRAL_ROLES = [
    "Driver 🚗", "Milkman 🥛", "Delivery Boy 📦", "Chef 🍳", "Gardener 🌻", 
    "Teacher 🍎", "Doctor 🩺", "Electrician ⚡", "Farmer 🚜", "Carpenter 🪚", 
    "Mechanic 🔧", "Postman ✉️", "Barber 💈", "Shopkeeper 🏪"
];

function setGameMode(gameKey) {
    GameState.selectedGame = gameKey;
    
    const logoIcon = document.getElementById('welcome-logo-icon');
    const title = document.getElementById('welcome-title');
    const tagline = document.getElementById('welcome-tagline');
    const rulesTitle = document.getElementById('rules-title');
    const rulesList = document.getElementById('rules-list');
    
    if (gameKey === 'mrwhite') {
        logoIcon.textContent = '🎭';
        title.textContent = 'Mr. White';
        tagline.textContent = 'The Social Deduction Party Game';
        rulesTitle.textContent = 'How to Play';
        rulesList.innerHTML = `
            <li>🎴 Everyone gets a secret word</li>
            <li>🤔 One player has a DIFFERENT word</li>
            <li>💬 Give clues about your word</li>
            <li>🗳️ Vote to find the odd one out!</li>
        `;
        document.getElementById('setup-topic-section').style.display = 'block';
        document.getElementById('setup-roles-section').style.display = 'none';
        
        document.getElementById('online-setup-topic-section').style.display = 'block';
        document.getElementById('online-setup-roles-section').style.display = 'none';
    } else {
        logoIcon.textContent = '👑';
        title.textContent = 'Raja Rani';
        tagline.textContent = 'The Classic Tamil Chits Game';
        rulesTitle.textContent = 'Roles and Objectives';
        rulesList.innerHTML = `
            <li>👑 Raja (+1000 points) & 👸 Rani (+500 points)</li>
            <li>👨‍💼 Minister (+250 points) - for 5+ players</li>
            <li>👮 Police (Find the Thief to get +100 points)</li>
            <li>🕵️ Thief (Avoid the Police to get +100 points)</li>
        `;
        document.getElementById('setup-topic-section').style.display = 'none';
        document.getElementById('setup-roles-section').style.display = 'block';
        updateRolesPreview();
        
        document.getElementById('online-setup-topic-section').style.display = 'none';
        document.getElementById('online-setup-roles-section').style.display = 'block';
        updateOnlineRolesPreview();
    }
}

function getRolesForCount(count) {
    const roles = [];
    if (count >= 3) {
        roles.push({ key: 'raja', name: 'Raja 👑', points: 1000 });
        roles.push({ key: 'police', name: 'Police 👮', points: 'Variable' });
        roles.push({ key: 'thief', name: 'Thief 🕵️', points: 100 });
    }
    if (count >= 4) {
        roles.push({ key: 'rani', name: 'Rani 👸', points: 500 });
    }
    if (count >= 5) {
        roles.push({ key: 'minister', name: 'Minister 👨‍💼', points: 250 });
    }
    
    let neutralIdx = 0;
    while (roles.length < count) {
        const neutralName = NEUTRAL_ROLES[neutralIdx % NEUTRAL_ROLES.length];
        roles.push({ key: 'neutral', name: neutralName, points: 0 });
        neutralIdx++;
    }
    return roles;
}

function updateRolesPreview() {
    const list = document.getElementById('roles-preview-list');
    if (!list) return;
    list.innerHTML = '';
    
    const count = GameState.playerCount;
    const roles = getRolesForCount(count);
    
    roles.forEach(role => {
        const chip = document.createElement('div');
        chip.className = 'player-chip';
        chip.style.borderColor = role.key === 'police' ? '#ffd93d' : 'rgba(0, 255, 136, 0.2)';
        chip.innerHTML = `${role.name}`;
        list.appendChild(chip);
    });
}

function updateOnlineRolesPreview() {
    const list = document.getElementById('online-roles-preview-list');
    if (!list) return;
    list.innerHTML = '';
    
    const count = onlinePlayers.length || 3;
    const roles = getRolesForCount(count);
    
    roles.forEach(role => {
        const chip = document.createElement('div');
        chip.className = 'player-chip';
        chip.style.borderColor = role.key === 'police' ? '#ffd93d' : 'rgba(0, 255, 136, 0.2)';
        chip.innerHTML = `${role.name}`;
        list.appendChild(chip);
    });
}

function initializeRajaRaniVoting() {
    const container = document.getElementById('vote-options');
    container.innerHTML = '';
    
    const candidates = GameState.players.filter(p => p.role !== 'police');
    candidates.forEach(player => {
        const btn = document.createElement('button');
        btn.className = 'vote-btn';
        btn.innerHTML = `<span>${player.name}</span>`;
        btn.addEventListener('click', () => accuseRajaRaniThief(player.name));
        container.appendChild(btn);
    });
}

function accuseRajaRaniThief(accusedName) {
    GameState.rajaRaniAccused = accusedName;
    tallyRajaRaniScores();
}

function tallyRajaRaniScores() {
    const accused = GameState.players.find(p => p.name === GameState.rajaRaniAccused);
    const thief = GameState.players.find(p => p.role === 'thief');
    const isCorrect = accused.role === 'thief';
    
    GameState.players.forEach(p => {
        if (p.role === 'raja') {
            p.score = 1000;
        } else if (p.role === 'rani') {
            p.score = 500;
        } else if (p.role === 'minister') {
            p.score = 250;
        } else if (p.role === 'police') {
            p.score = isCorrect ? 100 : 0;
        } else if (p.role === 'thief') {
            p.score = isCorrect ? 0 : 100;
        } else {
            p.score = 0;
        }
        
        if (!GameState.cumulativeScores[p.name]) {
            GameState.cumulativeScores[p.name] = 0;
        }
        GameState.cumulativeScores[p.name] += p.score;
        
        if (!GameState.scoreHistory[p.name]) {
            GameState.scoreHistory[p.name] = [];
        }
        GameState.scoreHistory[p.name].push(p.score);
    });
    
    const resultContent = document.getElementById('vote-result-content');
    const continueBtn = document.getElementById('continue-after-vote');
    
    if (isCorrect) {
        resultContent.innerHTML = `
            <div class="result-icon">👮🎯</div>
            <h2>Police Caught the Thief!</h2>
            <p class="eliminated-name">${GameState.rajaRaniAccused}</p>
            <p class="result-message">was indeed the <strong>Thief!</strong></p>
            <p class="result-sub">Police gets +100 points. Thief gets 0 points.</p>
        `;
    } else {
        resultContent.innerHTML = `
            <div class="result-icon">🕵️💨</div>
            <h2>Thief Escaped!</h2>
            <p class="eliminated-name">${GameState.rajaRaniAccused}</p>
            <p class="result-message">was the <strong>${accused ? accused.roleName : 'Neutral'}</strong>, not the Thief!</p>
            <p class="result-sub">The Thief was <strong>${thief ? thief.name : 'Unknown'}</strong>.</p>
            <p class="result-sub">Thief gets +100 points. Police gets 0 points.</p>
        `;
    }
    
    continueBtn.textContent = 'View Scoreboard';
    continueBtn.style.display = 'block';
    showScreen('vote-results-screen');
}

function showRajaRaniScoreboard() {
    GameState.gamePhase = 'gameover';
    
    const announcement = document.getElementById('winner-announcement');
    announcement.innerHTML = `
        <div class="winner-icon">🏆</div>
        <h2>Round ${GameState.currentRound} Results</h2>
    `;
    
    const summary = document.getElementById('game-summary');
    summary.innerHTML = '<h3>Round Scores</h3>';
    
    GameState.players.forEach(p => {
        summary.innerHTML += `
            <div class="summary-item">
                <span>${p.name} (${p.roleName})</span>
                <strong style="color: #00ff88;">+${p.score}</strong>
            </div>
        `;
    });
    
    const tableDiv = document.getElementById('cumulative-scoreboard-table');
    document.getElementById('cumulative-scoreboard-container').style.display = 'block';
    
    let tableHtml = `
        <table class="scoreboard-table">
            <thead>
                <tr>
                    <th>Player</th>
    `;
    
    for (let r = 1; r <= GameState.currentRound; r++) {
        tableHtml += `<th>R${r}</th>`;
    }
    tableHtml += `
                    <th>Total</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    // Sort player names by cumulative score descending
    const sortedNames = [...GameState.playerNames].sort((a, b) => {
        return (GameState.cumulativeScores[b] || 0) - (GameState.cumulativeScores[a] || 0);
    });
    
    sortedNames.forEach(name => {
        tableHtml += `
            <tr>
                <td>${name}</td>
        `;
        const history = GameState.scoreHistory[name] || [];
        for (let r = 0; r < GameState.currentRound; r++) {
            const score = history[r] !== undefined ? history[r] : '-';
            tableHtml += `<td>${score}</td>`;
        }
        tableHtml += `
                <td class="total-score">${GameState.cumulativeScores[name] || 0}</td>
            </tr>
        `;
    });
    
    tableHtml += `
            </tbody>
        </table>
    `;
    
    tableDiv.innerHTML = tableHtml;
    
    const playAgainBtn = document.getElementById('play-again');
    if (isOnline) {
        if (isHost) {
            playAgainBtn.textContent = 'Next Round (Host)';
            playAgainBtn.style.display = 'block';
        } else {
            playAgainBtn.style.display = 'none';
        }
    } else {
        playAgainBtn.textContent = 'Next Round';
        playAgainBtn.style.display = 'block';
    }
    
    showScreen('game-over-screen');
}

function startNextRajaRaniRound() {
    GameState.currentRound++;
    GameState.rajaRaniAccused = null;
    
    assignRoles();
    
    GameState.availableCards = Array(GameState.playerCount).fill(false);
    GameState.revealedCount = 0;
    GameState.gamePhase = "reveal";
    
    showScreen('card-reveal-screen');
    initializeCardGrid();
}

function showOnlineRajaRaniAccusedResult(accusedName, isCorrect) {
    const resultContent = document.getElementById('vote-result-content');
    const continueBtn = document.getElementById('continue-after-vote');
    
    const accused = GameState.players.find(p => p.name === accusedName);
    const thief = GameState.players.find(p => p.role === 'thief');
    
    if (isCorrect) {
        resultContent.innerHTML = `
            <div class="result-icon">👮🎯</div>
            <h2>Police Caught the Thief!</h2>
            <p class="eliminated-name">${accusedName}</p>
            <p class="result-message">was indeed the <strong>Thief!</strong></p>
            <p class="result-sub">Police gets +100 points. Thief gets 0 points.</p>
        `;
    } else {
        resultContent.innerHTML = `
            <div class="result-icon">🕵️💨</div>
            <h2>Thief Escaped!</h2>
            <p class="eliminated-name">${accusedName}</p>
            <p class="result-message">was the <strong>${accused ? accused.roleName : 'Neutral'}</strong>, not the Thief!</p>
            <p class="result-sub">The Thief was <strong>${thief ? thief.name : 'Unknown'}</strong>.</p>
            <p class="result-sub">Thief gets +100 points. Police gets 0 points.</p>
        `;
    }
    
    if (isHost) {
        continueBtn.textContent = 'View Scoreboard';
        continueBtn.style.display = 'block';
    } else {
        continueBtn.style.display = 'none';
    }
    
    showScreen('vote-results-screen');
}

function endRajaRaniOnlineGame() {
    if (!isHost) return;
    
    sendBroadcast('ROUND_END', {
        players: GameState.players,
        cumulativeScores: GameState.cumulativeScores,
        scoreHistory: GameState.scoreHistory,
        currentRound: GameState.currentRound
    });
    
    showRajaRaniScoreboard();
}

function returnOnlineRajaRaniToLobby(newRound) {
    GameState.players = [];
    GameState.rajaRaniAccused = null;
    GameState.gamePhase = "setup";
    GameState.winner = null;
    GameState.mrWhitePlayer = null;
    GameState.currentRound = newRound;
    
    onlinePlayers.forEach(p => p.isReady = false);
    
    showScreen('room-screen');
    updateLobbyPlayerList();
    
    if (isHost) {
        updateOnlineRolesPreview();
    }
}

async function fetchConfig() {
    try {
        const response = await fetch('/api/config');
        if (response.ok) {
            const data = await response.json();
            if (data.url && data.key) {
                localStorage.setItem('supabase_url', data.url);
                localStorage.setItem('supabase_key', data.key);
                
                // Hide reset API settings button since it's managed by Vercel environment variables
                const resetBtn = document.getElementById('reset-api-btn');
                if (resetBtn) {
                    resetBtn.style.display = 'none';
                }
            }
        }
    } catch (e) {
        console.warn('Could not fetch serverless configuration, falling back to local credentials.', e);
    }
}

// Disable keyboard shortcuts that could be used to cheat
document.addEventListener('keydown', (e) => {
    // Disable F5 refresh
    if (e.key === 'F5') {
        e.preventDefault();
    }
    // Disable Ctrl+R refresh
    if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
    }
    // Disable Ctrl+Shift+I dev tools
    if (e.ctrlKey && e.shiftKey && e.key === 'I') {
        e.preventDefault();
    }
});
