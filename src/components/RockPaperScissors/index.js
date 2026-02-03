import {Component} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'

import {
  AppContainer,
  GameContainer,
  Header,
  ScoreCard,
  ScoreText,
  ScoreValue,
  ChoicesContainer,
  ChoiceButton,
  ChoiceImage,
  ResultView,
  ResultText,
  PlayAgainButton,
  RulesButton,
  RulesImage,
  PopupContainer,
  CloseButton,
} from './styledComponents'

class RockPaperScissors extends Component {
  state = {
    score: 0,
    isGameOver: false,
    yourChoice: {},
    opponentChoice: {},
    result: '',
  }

  getRandomChoice = () => {
    const {choicesList} = this.props
    const randomIndex = Math.floor(Math.random() * choicesList.length)
    return choicesList[randomIndex]
  }

  getResult = (yourId, opponentId) => {
    if (yourId === opponentId) return 'IT IS DRAW'

    if (
      (yourId === 'ROCK' && opponentId === 'SCISSORS') ||
      (yourId === 'SCISSORS' && opponentId === 'PAPER') ||
      (yourId === 'PAPER' && opponentId === 'ROCK')
    ) {
      return 'YOU WON'
    }

    return 'YOU LOSE'
  }

  onClickChoice = choice => {
    const opponentChoice = this.getRandomChoice()
    const result = this.getResult(choice.id, opponentChoice.id)

    this.setState(prevState => ({
      yourChoice: choice,
      opponentChoice,
      result,
      isGameOver: true,
      score:
        result === 'YOU WON'
          ? prevState.score + 1
          : result === 'YOU LOSE'
          ? prevState.score - 1
          : prevState.score,
    }))
  }

  playAgain = () => {
    this.setState({isGameOver: false})
  }

  renderPlayingView = () => {
    const {choicesList} = this.props

    return (
      <ChoicesContainer>
        <ChoiceButton
          data-testid="rockButton"
          onClick={() => this.onClickChoice(choicesList[0])}
        >
          <ChoiceImage
            src={choicesList[0].imageUrl}
            alt={choicesList[0].id}
          />
        </ChoiceButton>

        <ChoiceButton
          data-testid="scissorsButton"
          onClick={() => this.onClickChoice(choicesList[1])}
        >
          <ChoiceImage
            src={choicesList[1].imageUrl}
            alt={choicesList[1].id}
          />
        </ChoiceButton>

        <ChoiceButton
          data-testid="paperButton"
          onClick={() => this.onClickChoice(choicesList[2])}
        >
          <ChoiceImage
            src={choicesList[2].imageUrl}
            alt={choicesList[2].id}
          />
        </ChoiceButton>
      </ChoicesContainer>
    )
  }

  renderResultView = () => {
    const {yourChoice, opponentChoice, result} = this.state

    return (
      <ResultView>
        <div>
          <p>YOU</p>
          <ChoiceImage src={yourChoice.imageUrl} alt="your choice" />
        </div>

        <div>
          <p>OPPONENT</p>
          <ChoiceImage
            src={opponentChoice.imageUrl}
            alt="opponent choice"
          />
        </div>

        <ResultText>{result}</ResultText>
        <PlayAgainButton onClick={this.playAgain}>
          PLAY AGAIN
        </PlayAgainButton>
      </ResultView>
    )
  }

  render() {
    const {score, isGameOver} = this.state

    return (
      <AppContainer>
        <GameContainer>
          <Header>
            <h1>
              Rock <br /> Paper <br /> Scissors
            </h1>
            <ScoreCard>
              <ScoreText>Score</ScoreText>
              <ScoreValue>{score}</ScoreValue>
            </ScoreCard>
          </Header>

          {isGameOver ? this.renderResultView() : this.renderPlayingView()}
        </GameContainer>

        <Popup modal trigger={<RulesButton>Rules</RulesButton>}>
          {close => (
            <PopupContainer>
              <CloseButton onClick={close}>
                <RiCloseLine size={20} />
              </CloseButton>
              <RulesImage
                src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                alt="rules"
              />
            </PopupContainer>
          )}
        </Popup>
      </AppContainer>
    )
  }
}

export default RockPaperScissors
