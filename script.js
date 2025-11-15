
const App = () => {
  const [screen, setScreen] = React.useState(1);
  const [name, setName] = React.useState("");

  React.useEffect(() => {
    const interval = setInterval(createDust, 200);
    return () => clearInterval(interval);
  }, []);

  const playWand = () => {
    document.getElementById('wandSound').play();
  };

  const createDust = () => {
    const dust = document.createElement('div');
    dust.className = 'fairy-dust';
    dust.style.left = Math.random() * window.innerWidth + 'px';
    dust.style.top = Math.random() * window.innerHeight + 'px';
    document.body.appendChild(dust);
    setTimeout(() => dust.remove(), 1500);
  };

  return (
    React.createElement('div', {}, [
      React.createElement('div', { className: 'fairy' }),

      screen === 1 &&
        React.createElement('div', { className: 'screen' }, [
          React.createElement('h1', {}, '✨ Welcome to the Fairy Forest ✨'),
          React.createElement('p', {}, 'Enter your child\'s name to begin'),
          React.createElement('input', {
            placeholder: 'Child\'s Name',
            value: name,
            onChange: e => setName(e.target.value)
          }),
          React.createElement('button', {
            className: 'button',
            onClick: () => { setScreen(2); playWand(); }
          }, 'Begin Magic')
        ]),

      screen === 2 &&
        React.createElement('div', { className: 'screen' }, [
          React.createElement('h2', {}, `🧚‍♀️ Hello ${name || 'Fairy Friend'}!`),
          React.createElement('p', {}, 'A magical birthday adventure awaits…'),
          React.createElement('button', { className: 'button', onClick: () => setScreen(3) }, 'See Details')
        ]),

      screen === 3 &&
        React.createElement('div', { className: 'screen' }, [
          React.createElement('h2', {}, '🎉 Party Details'),
          React.createElement('p', {}, '📅 Date: Your chosen date'),
          React.createElement('p', {}, '📍 Location: Your magical place'),
          React.createElement('button', { className: 'button', onClick: () => setScreen(4) }, 'RSVP')
        ]),

      screen === 4 &&
        React.createElement('div', { className: 'screen' }, [
          React.createElement('h2', {}, '✨ RSVP'),
          React.createElement('p', {}, 'Tap below to confirm your magical arrival!'),
          React.createElement('a', { href: '#', className: 'button' }, 'RSVP Here')
        ])
    ])
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
