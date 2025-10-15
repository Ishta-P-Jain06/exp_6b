const EventEmitter = require('events');
const eventEmitter = new EventEmitter();

eventEmitter.on('greet', (name) => {
    console.log(`hello ! , ${name}`);
});

eventEmitter.on('farewell', (name) => {
    console.log(`goodbye !, ${name}`);
});

const useAction = (action, name) => {
    eventEmitter.emit(action, name);
};

// useAction('greet', 'Alce');
// useAction('farewell', 'bob');
const stimulateUserActions = () => {
    useAction('greet', 'alice');
    useAction('farwell', 'bob');
};
module.exports = stimulateUserActions;
