function Poem() {
  const poem = [
    "An old silent pond...",
    "A frog jumps into the pond,",
    "splash! Silence again."
  ];

  return (
    <div>
      {poem.map((line, index) => (
        <div key={index}>
          <p>{line}</p>
          {index < poem.length - 1 && <hr />}
        </div>
      ))}
    </div>
  );
}

export default Poem;