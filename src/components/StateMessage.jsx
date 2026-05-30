function StateMessage({ type = 'empty', title, message }) {
  return (
    <div className={`state-message state-${type}`}>
      <div className="state-orb">{type === 'error' ? '!' : '...'}</div>
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  )
}

export default StateMessage
