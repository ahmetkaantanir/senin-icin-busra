export class Achievements {
  constructor(state,announce){this.state=state;this.announce=announce;}
  unlock(id,message){if(this.state.achievements.has(id))return false;this.state.achievements.add(id);this.state.persist?.();if(message)this.announce(message);return true;}
}
