const fs = require('fs');

const command = process.argv[2];
const content = process.argv[3];

if (command === 'write') {
    fs.appendFileSync('posts.txt', content + '\n');
    console.log('Content written to posts.txt');
}

else if (command === 'read') {
    const post = fs.readFileSync('posts.txt', 'utf-8');
    console.log('Your blog posts:');
    console.log(post);
}

else if (command === 'delete') {
    fs.writeFileSync('posts.txt', '');
    console.log('All posts are deleted.');
}

else {
    console.log('Invalid command. Use "write", "read", or "delete".');
}