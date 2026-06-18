function WelcomeWithProps( props){
    return(
        <>
        <h2>
            { props.message} <br />
            {props.anothermessage}
        </h2>
        </>
    )
}
export default WelcomeWithProps;