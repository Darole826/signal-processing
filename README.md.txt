



Array `.join()`
1. It takes all the items in an array and smashes them together into one single string. The argument you give it is what separates the items.
2. `['0', '1', '1', '0'].join()` just returns `"0,1,1,0"` because it adds a comma by default. If you pass `'-'` as the argument, it changes to `"0-1-1-0"`.

String `.charAt()`
1. It looks at a string and returns the specific character at the index number you give it. If you ask for an index that doesn't exist, it just gives you an empty string `""` instead of crashing.
2. `'0110'.charAt(1)` gives back `"1"`. `'0110'.charAt(4)` gives back `""` (because counting starts at 0, so index 4 is past the end of the text).

String `.slice()`
1. The `start` argument is where it begins cutting the string (and includes that character). The `end` argument is where it stops (but it does not include that end character).
2. `'abcdef'.slice(1, 4)` returns `"bcd"` (it grabs index 1, 2, and 3).
3. If `const bits = '0100000101000010'`, you would write `bits.slice(0, 8)` to get the first eight bits, and `bits.slice(8, 16)` to grab the next eight.

 `Number.parseInt(group, 2)`
1. `Number.parseInt('01000001', 2)` turns the text into the number `65`.
2. The `2` tells the function what number system to use. Base `2` means it reads it as binary (0s and 1s).

