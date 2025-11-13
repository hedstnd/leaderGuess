var leaderboard = [];
var statName;
var season;
var allStats = [
  {
    "leaderCategories": "hits",
    "stat": "Hits",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "homeRuns",
    "stat": "Home Runs",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "rbi",
    "stat": "RBI",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "walks",
    "stat": "Walks",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "totalBases",
    "stat": "Total Bases",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "doubles",
    "stat": "Doubles",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "triples",
    "stat": "Triples",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "stolenBases",
    "stat": "Stolen Bases",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "atBats",
    "stat": "At Bats",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "plateAppearances",
    "stat": "Plate Appearances",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "strikeOuts",
    "stat": "Strikeouts (Hitting)",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "runs",
    "stat": "Runs Scored",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "extraBaseHits",
    "stat": "Extra Base Hits",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "hbp",
    "stat": "Hit By Pitch",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "gidp",
    "stat": "Ground into Double Play",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "intentionalWalks",
    "stat": "Intentional Walks",
    "statGroup": "hitting",
    "playerPool": "all"
  },
  {
    "leaderCategories": "avg",
    "stat": "Batting Average",
    "statGroup": "hitting",
    "playerPool": "qualified"
  },
  {
    "leaderCategories": "obp",
    "stat": "On Base Percentage",
    "statGroup": "hitting",
    "playerPool": "qualified"
  },
  {
    "leaderCategories": "slg",
    "stat": "Slugging Percentage",
    "statGroup": "hitting",
    "playerPool": "qualified"
  },
  {
    "leaderCategories": "ops",
    "stat": "OPS",
    "statGroup": "hitting",
    "playerPool": "qualified"
  },
  {
    "leaderCategories": "wins",
    "stat": "Wins",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "losses",
    "stat": "Losses",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "games",
    "stat": "Games (P)",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "gamesStarted",
    "stat": "Starts (P)",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "strikeOuts",
    "stat": "Strikeouts (P)",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "homeRuns",
    "stat": "HR Allowed",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "hits",
    "stat": "Hits Allowed",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "walks",
    "stat": "BB Allowed",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "battersFaced",
    "stat": "Batters Faced",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "holds",
    "stat": "Holds",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "completeGames",
    "stat": "Complete Games",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "shutouts",
    "stat": "Shutouts",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "runs",
    "stat": "Runs Allowed",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "earnedRuns",
    "stat": "Earned Runs",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "gamesFinished",
    "stat": "Games Finished (P)",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "blownSaves",
    "stat": "Blown Saves",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "saves",
    "stat": "Saves",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "hitBatsmen",
    "stat": "Hit Batsmen",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "pickoffs",
    "stat": "Pickoffs (P)",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "wildPitches",
    "stat": "Wild Pitches",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "inningsPitched",
    "stat": "Innings Pitched",
    "statGroup": "pitching",
    "playerPool": "all"
  },
  {
    "leaderCategories": "avg",
    "stat": "Batting Average Against",
    "statGroup": "pitching",
    "playerPool": "qualified"
  },
  {
    "leaderCategories": "era",
    "stat": "ERA",
    "statGroup": "pitching",
    "playerPool": "qualified"
  },
  {
    "leaderCategories": "whip",
    "stat": "WHIP",
    "statGroup": "pitching",
    "playerPool": "qualified"
  },
  {
    "leaderCategories": "strikeoutWalkRatio",
    "stat": "K:BB Ratio",
    "statGroup": "pitching",
    "playerPool": "qualified"
  },
  {
    "leaderCategories": "strikeoutsPer9Inn",
    "stat": "K/9 Innings",
    "statGroup": "pitching",
    "playerPool": "qualified"
  },
  {
    "leaderCategories": "walksPer9Inn",
    "stat": "BB/9 Innings",
    "statGroup": "pitching",
    "playerPool": "qualified"
  },
  {
    "leaderCategories": "hitsPer9Inn",
    "stat": "H/9 Innings",
    "statGroup": "pitching",
    "playerPool": "qualified"
  },
  {
    "leaderCategories": "runsScoredPer9Inn",
    "stat": "Runs Allowed/9 Innings",
    "statGroup": "pitching",
    "playerPool": "qualified"
  }
];
var date = new Date();
date.setDate(date.getDate() - 120);
window.onload = async function() {
	season = Math.floor(Math.random() * (date.getFullYear() - 1876)) + 1876;
	var stat = allStats[Math.floor(Math.random() * allStats.length)];
	statName = stat.stat;
	var board = await getData("https://statsapi.mlb.com/api/v1/stats/leaders?season="+season+"&leaderCategories="+stat.leaderCategories+"&limit=10&statGroup="+stat.statGroup+"&playerPool="+stat.playerPool+"&hydrate=team");
	leaderboard = board.leagueLeaders[0].leaders;
	if (board.leagueLeaders.length == 0 || !board.leagueLeaders[0].leaders) {
		window.location.reload();
	}
	displayBoard();
}

function displayBoard() {
	var ind = 0;
	while (leaderboard[ind].rank == 1) {
		var player = document.createElement("li");
		player.className = "first";
		player.setAttribute("value",leaderboard[ind].rank);
		player.innerHTML = "<div id=\"_"+leaderboard[ind].person.id+"\">███████</div><div class=\"statVal\">"+leaderboard[ind].value+"</div>";
		document.getElementById("rank").appendChild(player);
		ind++;
	}
	while (ind < leaderboard.length) {
		var player = document.createElement("li");
		player.setAttribute("value",leaderboard[ind].rank);
		var retText = "<div id=\"_"+leaderboard[ind].person.id+"\">"+leaderboard[ind].person.lastName+" &bull; ";
		if (leaderboard[ind].numTeams != 1) {
			retText+= leaderboard[ind].numTeams+"TM";
		} else {
			retText+= leaderboard[ind].team.abbreviation;
		}
		retText+= "</div><span class=\"statVal\">"+leaderboard[ind].value+"</span>";
		player.innerHTML = retText;
		document.getElementById("rank").appendChild(player);
		ind++;
	}
}

function reveal() {
	document.getElementById("yearAndStat").innerText = season + " " + statName;
	var ind = 0;
	while (leaderboard[ind].rank == 1) {
		var repText = leaderboard[ind].person.lastName + " &bull; ";
		if (leaderboard[ind].numTeams > 1) {
			repText+= leaderboard[ind].numTeams+"TM";
		} else {
			repText+= leaderboard[ind].team.abbreviation;
		}
		document.getElementById("_"+leaderboard[ind].person.id).innerHTML = document.getElementById("_"+leaderboard[ind].person.id).innerHTML.replaceAll("███████",repText);
		ind++;
	}
}

async function getData(url) {
	var ret;
	var jso = await fetch(url);
	ret = await jso.json();
	return ret;
}