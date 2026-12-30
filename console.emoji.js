
/**
 * console.emoji.js
 *
 * Custom emoji-powered console logging utilities.
 *
 * Inspired by console.frog by Tim Holman
 * https://github.com/tholman/console-dot-frog/
 *
 * @license MIT
 */

(function (global) {
  'use strict';

  // Ensure console is available.
  if (!global.console) return;

  const emojis = {
    unicorn: '🦄',
    pizza: '🍕',
    poo: '💩',
    rocket: '🚀',
    fire: '🔥',
    heart: '❤️',
    coffee: '☕',
    warning: '⚠️',
    success: '✅',
    error: '❌',
    info: 'ℹ️',
    debug: '🐛',
  };

  /**
   * Creates an emoji-based console logger.
   *
   * @param {string} emoji - Emoji prefix.
   * @returns {Function} Console logging function.
   */
  function createLogger(emoji) {
    return function (...args) {
      global.console.log(emoji, ...args);
    };
  }

  /**
   * Register emoji loggers on the console object.
   */
  Object.entries(emojis).forEach(([name, emoji]) => {
    if (!(name in global.console)) {
      Object.defineProperty(global.console, name, {
        value: createLogger(emoji),
        writable: true,
        configurable: true,
        enumerable: false,
      });
    }
  });

  /**
   * Generic emoji logger.
   *
   * @param {string} emoji
   * @param {...any} args
   */
  global.console.emoji = function (emoji, ...args) {
    global.console.log(emoji, ...args);
  };

})(typeof globalThis !== 'undefined' ? globalThis : window);


// ------------------------------------
// Examples
// ------------------------------------

console.unicorn('Magical!');
console.beer('Cheers!');
console.pizza('Tasty!');
console.poo('Oh f*ck!');

console.rocket('Launching application...');
console.fire('Something is heating up!');
console.heart('Made with love!');
console.coffee('Time for a break!');

console.success('Operation completed successfully.');
console.error('Something went wrong.');
console.warning('Please check your configuration.');
console.info('Application initialized.');
console.debug('Debugging information...');

// Custom emoji
console.emoji('🎉', 'Welcome to the application!');
console.emoji('🌈', 'Have a colorful day!');
