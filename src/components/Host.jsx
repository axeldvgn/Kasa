function Host({ name, picture }) {
  const [firstName, ...lastName] = name.split(' ')

  return (
    <div className="host">
      <p className="host_name">
        {firstName}
        <br />
        {lastName.join(' ')}
      </p>
      <img className="host_picture" src={picture} alt={name} />
    </div>
  )
}

export default Host
