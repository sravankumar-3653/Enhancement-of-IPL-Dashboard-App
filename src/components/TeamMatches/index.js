// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

const teamColors = {
  RCB: 'rcb',
  KKR: 'kkr',
  CSK: 'csk',
  RR: 'rr',
  MI: 'mi',
  SRH: 'srh',
  DC: 'dc',
  KXP: 'kxp',
}

class TeamMatches extends Component {
  state = {
    teamData: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const formattedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatch: {
        umpires: data.latest_match_details.umpires,
        result: data.latest_match_details.result,
        manOfTheMatch: data.latest_match_details.man_of_the_match,
        date: data.latest_match_details.date,
        venue: data.latest_match_details.venue,
        competingTeam: data.latest_match_details.competing_team,
        competingTeamLogo: data.latest_match_details.competing_team_logo,
        firstInnings: data.latest_match_details.first_innings,
        secondInnings: data.latest_match_details.second_innings,
        matchStatus: data.latest_match_details.match_status,
      },
      recentMatches: data.recent_matches.map(match => ({
        id: match.id,
        competingTeam: match.competing_team,
        competingTeamLogo: match.competing_team_logo,
        result: match.result,
        matchStatus: match.match_status,
      })),
    }

    this.setState({teamData: formattedData, isLoading: false})
  }

  renderLoader = () => (
    <div testid="loader">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  render() {
    const {teamData, isLoading} = this.state
    const {match} = this.props
    const teamClass = teamColors[match.params.id]

    return (
      <div className={`team-matches-container ${teamClass}`}>
        {isLoading ? (
          this.renderLoader()
        ) : (
          <>
            <img
              src={teamData.teamBannerUrl}
              alt="team banner"
              className="team-banner"
            />
            <LatestMatch matchDetails={teamData.latestMatch} />
            <ul className="recent-matches-list">
              {teamData.recentMatches.map(eachMatch => (
                <MatchCard key={eachMatch.id} matchDetails={eachMatch} />
              ))}
            </ul>
          </>
        )}
      </div>
    )
  }
}

export default TeamMatches
