import React, { useState } from 'react';
import InfoCo from "../components/InfoCo";
import Nav from '../components/nav';
import Footer from '../components/footer';

const Check = () => {
  const contentMap = {
    js: [`
        JavaScript (JS) is a programming language and a core technology of the web platform, alongside HTML and CSS, used to create dynamic and interactive content on websites and web applications.
        `],
    node: [`Node.js is a cross-platform, open-source JavaScript runtime environment that can run on Windows, Linux, Unix, macOS, and more. Node.js runs on the V8 JavaScript engine, and executes JavaScript code outside a web browser.`],
    react: [`React is the library for web and native user interfaces. Build user interfaces out of individual pieces called components written in JavaScript. `],
   
  };

  const initialState = Object.keys(contentMap).reduce((acc, topic) => {
    acc[topic] = false;
    return acc;
  }, {});
  const [checkedTopics, setCheckedTopics] = useState(initialState);

  const handleChange = (e) => {
    const { name, checked } = e.target;
    setCheckedTopics(prev => ({ ...prev, [name]: checked }));
  };

  return (
    <>
      <Nav />
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-4">
            <h5>Select Topics</h5>
            {Object.keys(contentMap).map(topic => (
              <div key={topic} className="form-check mb-2">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={`check-${topic}`}
                  name={topic}
                  checked={checkedTopics[topic]}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor={`check-${topic}`}>
                  {topic.charAt(0).toUpperCase() + topic.slice(1)}
                </label>
              </div>
            ))}
          </div>

          <div className="col-md-8">
            <h5>Selected Content</h5>
            {Object.entries(checkedTopics)
              .filter(([_, isChecked]) => isChecked)
              .map(([topic]) => (
                <div key={topic} className="mb-3">
                  <h6>{topic.charAt(0).toUpperCase() + topic.slice(1)}</h6>
                  <InfoCo items={contentMap[topic]} />
                </div>
              ))}

           
            {Object.values(checkedTopics).every(checked => !checked) && (
              <p>No topics selected</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Check;
