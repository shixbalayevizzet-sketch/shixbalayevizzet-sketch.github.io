(() => {
  const canvas=document.getElementById("metro-canvas");
  const ctx=canvas.getContext("2d");
  const overlay=document.getElementById("metro-overlay");
  const title=document.getElementById("metro-card-title");
  const kicker=document.getElementById("metro-card-kicker");
  const text=document.getElementById("metro-card-text");
  const cardImage=document.getElementById("metro-card-image");
  const action=document.getElementById("metro-card-action");
  const skip=document.getElementById("metro-skip");
  const finalOverlay=document.getElementById("metro-final-overlay");
  const finalSections=document.getElementById("metro-final-sections");
  const finalRestart=document.getElementById("metro-final-restart");
  const logic=window.MetroRunnerLogic;
  const drawing=window.MetroRunnerDrawing;
  const input=window.MetroRunnerInput;
  const state=logic.createState();
  let last=0;
  let cardMode="start";

  ctx.setTransform(2,0,0,2,0,0);
  ctx.imageSmoothingEnabled=true;

  window.MetroRunner={
    state,
    reset:()=>logic.reset(state),
    getCardCount:()=>state.coins,
    showCoin:(card)=>showCoinCard(card),
    showFinal:(cards)=>showFinalCard(cards)
  };

  function showCard(cardTitle,cardText,buttonText,mode,imageSrc,imageAlt) {
    state.running=false;
    cardMode=mode;
    kicker.textContent=mode==="crash"?"RUN ENDED":"METRO RUNNER";
    title.textContent=cardTitle;
    text.textContent=cardText;
    action.textContent=buttonText;
    if (imageSrc) {
      cardImage.src=imageSrc;
      cardImage.alt=imageAlt || "";
      cardImage.hidden=false;
    } else {
      cardImage.removeAttribute("src");
      cardImage.alt="";
      cardImage.hidden=true;
    }
    overlay.hidden=false;
    action.focus({preventScroll:true});
  }

  function showCoinCard(card) {
    showCard(card[0],card[1],"Continue","coin",card[2],card[3]);
  }

  function showFinalCard(cards) {
    state.running=false;
    state.items=[];
    state.finished=true;
    finalSections.textContent="";
    cards.forEach((card) => {
      const section=document.createElement("section");
      section.className="metro-final-section";
      const heading=document.createElement("h3");
      heading.textContent=card[0];
      const description=document.createElement("p");
      description.textContent=card[1];
      section.append(heading,description);
      finalSections.append(section);
    });
    overlay.hidden=true;
    finalOverlay.hidden=false;
  }

  function startRun() {
    const AudioContext=window.AudioContext || window.webkitAudioContext;
    if (AudioContext && !state.audio) state.audio=new AudioContext();
    state.running=true;
    overlay.hidden=true;
    finalOverlay.hidden=true;
    state.finished=false;
    canvas.focus({preventScroll:true});
  }

  action.addEventListener("click", () => {
    if (cardMode==="crash" || cardMode==="start") {
      logic.reset(state);
      startRun();
    } else if (cardMode==="skip") {
      logic.reset(state);
      startRun();
    } else {
      startRun();
    }
  });

  finalRestart.addEventListener("click", () => {
    finalOverlay.hidden=true;
    logic.reset(state);
    state.finished=false;
    startRun();
  });

  skip.addEventListener("click", () => {
    const cards=window.MetroRunnerData.cards;
    state.running=false;
    cardMode="skip";
    kicker.textContent="MY JOURNEY";
    title.textContent="Izzat Shikhbalayev";
    text.innerHTML=cards.map(card=>`<strong>${card[0]}</strong><br>${card[1]}`).join("<br><br>");
    cardImage.hidden=true;
    cardImage.removeAttribute("src");
    action.textContent="Continue";
    overlay.hidden=false;
    action.focus({preventScroll:true});
  });

  input.bind(canvas,state,{
    move:(direction)=>logic.move(state,direction),
    jump:()=>logic.jump(state)
  });

  showCard("Metro Runner","Swipe or use arrows to change track and jump. Collect 5 coins to unlock my story.","Start running","start");

  function frame(time) {
    const dt=Math.min((time-last)/1000,.05);
    last=time;
    if (state.running) {
      state.position += (state.lane-state.position)*Math.min(1,dt*13);
      logic.update(state,dt,
        (cardOrCards,final)=>{
          if (final) showFinalCard(cardOrCards);
          else showCoinCard(cardOrCards);
        },
        ()=>showCard("Crash!","Your run is over. Start again from the beginning.","Try again","crash")
      );
    }
    drawing.draw(ctx,state);
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
