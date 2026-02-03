import styled from 'styled-components'

export const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #223a5f;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`

export const GameContainer = styled.div`
  width: 90%;
  max-width: 600px;
`

export const Header = styled.div`
  border: 2px solid #ffffff;
  border-radius: 10px;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  color: #ffffff;
`

export const ScoreCard = styled.div`
  background-color: #ffffff;
  border-radius: 8px;
  padding: 10px 20px;
  text-align: center;
`

export const ScoreText = styled.p`
  margin: 0;
  font-family: Roboto;
  color: #223a5f;
`

export const ScoreValue = styled.p`
  margin: 0;
  font-family: Roboto;
  font-size: 24px;
  font-weight: bold;
  color: #223a5f;
`

export const ChoicesContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 40px;
`

export const ChoiceButton = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  margin: 20px;
`

export const ChoiceImage = styled.img`
  width: 120px;
`

export const ResultView = styled.div`
  margin-top: 40px;
  color: #ffffff;
  text-align: center;
`

export const ResultText = styled.p`
  font-size: 24px;
  font-family: Bree Serif;
`

export const PlayAgainButton = styled.button`
  background-color: #ffffff;
  color: #223a5f;
  border: none;
  border-radius: 6px;
  padding: 10px 20px;
  font-family: Bree Serif;
  cursor: pointer;
`

export const RulesButton = styled.button`
  align-self: flex-end;
  background-color: transparent;
  border: 2px solid #ffffff;
  color: #ffffff;
  padding: 8px 15px;
  border-radius: 8px;
  cursor: pointer;
  margin-top: 20px;
`

export const PopupContainer = styled.div`
  background-color: #ffffff;
  padding: 20px;
  border-radius: 10px;
`

export const CloseButton = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  align-self: flex-end;
`

export const RulesImage = styled.img`
  width: 100%;
`
