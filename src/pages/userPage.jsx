import React, { useState } from 'react';

export default function UserPage() {
  const [currentComp, setCurrentComp] = useState(0);

  const components = [<UserComp />, <UserDetailsComp />, <AnotherComp />];

  function nextComp() {
    setCurrentComp((prev) => (prev + 1) % components.length);
  }

  function prevComp() {
    setCurrentComp((prev) => (prev - 1 + components.length) % components.length);
  }

  return (
    <>
      <h1>App</h1>
      <div>{components[currentComp]}</div>
      <button onClick={nextComp}>Next</button>
      <button onClick={prevComp}>Previous</button>
    </>
  );
}

function UserComp() {
  const [pass, setPass] = useState('');
  const [name, setName] = useState('');

  return (
    <>
      <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Enter Password" />
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Name" />
    </>
  );
}

function UserDetailsComp() {
  const [pass, setPass] = useState('');
  const [name, setName] = useState('');

  return (
    <>
      <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Enter Password" />
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Name" />
    </>
  );
}

function AnotherComp() {
  const [pass, setPass] = useState('');
  const [name, setName] = useState('');

  return (
    <>
      <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Enter Password" />
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Name" />
    </>
  );
}
