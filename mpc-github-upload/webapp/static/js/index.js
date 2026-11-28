Vue.component('alert', {
  data: function () {
    return {
      count: 0,
    }
  },
  props: ['show', 'msg', 'type'],
  template: '<div :class="\'text-center alert mt-4 \'+type" v-if="show">{{msg}}</div>'
})

const app = new Vue({
  delimiters: ["{:", ":}"],
  data() {
    return {
      types:['Calculate GDP', 'Chairman bid'],
      currTab: 0,
      create_act: { type: 0, name: '' },
      showInfo:{
        show: false,
        msg: '',
        type: 'alert-success'
      },
      acts: [],
      currentAct:{ amount: 0}
    }
  },
  methods: {
    changeTab: function (a) {
      this.currTab = a;
    },
    toDetailPage: function(act){
      window.location.href = "/home?id=" + act.id;
    },
    loadActs: function(){
      let self = this;
      axios.get("/acts").then(resp=>{
        console.log("load acts", resp);
        let data = resp.data;
        if(data.code == 0){
          self.acts = data.data;
          console.log("acts", self.acts);
          if(self.acts.length > 0){
            self.currentAct = self.acts[0];
          }
          self.checkQueryParam();
        }
      });
    },
    showDetail: function(act){
      this.currTab = 2;
      console.log("act is", act);
      this.currentAct = act;
    },
    createAct: function () {
      let self = this;
      let form01 = document.querySelector('#create_form');
      if (form01.reportValidity()) {
        const form = new FormData();
        form.append('type', self.create_act.type);
        form.append('name', self.create_act.name);
        axios.post("/create", form).then(resp => {
          console.log("create activity resp", resp.data);
          let data = resp.data;
          if(data.code == 0){
            self.showMsg(data.msg);
          }else{
            self.showMsg(data.msg, 'error');
          }
          self.loadActs();
        });
      }
    }, 
    showMsg: function(msg, type='info'){
      let self = this;
      this.showInfo.show = true;
      this.showInfo.msg = msg;
      if(type == "error"){
        this.showInfo.type = "alert-danger";
      }else{
        this.showInfo.type = "alert-success";
      }
      this.showInfo.show = true;
      setTimeout(function(){
        self.showInfo.show = false;
      }, 3000);
    },
    joinAct: function () {
      let self = this;
      if(self.currentAct.amount == null){
        self.showMsg("Please enter amount to join.", 'error');
        return;
      }
      const form = new FormData();
      form.append('id', self.currentAct.id);
      form.append('amount', self.currentAct.amount);
      axios.post("/join", form).then(resp => {
        console.log("joiin activity resp", resp.data);
        let data = resp.data;
        if(data.code == 0){
          self.showMsg("Join activity successfully.");
        }else{
          self.showMsg(data.msg, 'error');
        }
      });
    }, 
    finishAct: function () {
      let self = this;
      const form = new FormData();
      form.append('id', self.currentAct.id);
      axios.post("/finish", form).then(resp => {
        console.log("finish activity resp", resp.data);
        let data = resp.data;
        if(data.code == 0){
          self.showMsg("Activity finished.");
          window.location.href = "/home?id=" + self.currentAct.id
        }else{
          self.showMsg(data.msg, 'error');
        }
      });
    }, 
    reopenAct: function () {
      let self = this;
      const form = new FormData();
      form.append('id', self.currentAct.id);
      axios.post("/reopen", form).then(resp => {
        console.log("reopen activity resp", resp.data);
        let data = resp.data;
        if(data.code == 0){
          self.showMsg("Activity reopened.");
          window.location.href = "/home?id=" + self.currentAct.id;
        }else{
          self.showMsg(data.msg, 'error');
        }
      });
    }, 
    getQueryParam: function (name) {
      const queryString = window.location.search;
      const urlParams = new URLSearchParams(queryString);
      const queryParams = {};
    
      for (const [key, value] of urlParams.entries()) {
        queryParams[key] = value;
      }
    
      return queryParams[name];
      // return queryParams;
    },
    checkQueryParam: function(){
      let id = this.getQueryParam('id');
      if(id != null){
        for(let act of this.acts){
          if(act.id == id){
            this.showDetail(act);
          }
        }
      }
    }
  },
  computed: {
  },
  created() {
  },
  mounted: function(){
    this.loadActs();
  }

}).$mount('#container');