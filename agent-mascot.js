// The agent mascot for websites. No dependencies.
//   <script src="agent-mascot.js" defer></script>
//   <agent-mascot state="thinking"></agent-mascot>
// See README.md for everything it can do.
(() => {
if (typeof window === "undefined" || customElements.get("agent-mascot")) return;

// Copied from AgentExpressions/motion.json by tools/update-web.py. Change the motion there, not here.
const MOTION = {"defaults":{"ex":0,"ey":0,"es":1,"ew":1,"bl":0,"br":0,"s":1,"tx":0,"ty":0,"r":0,"sx":1,"sy":1,"z":0,"mc":0,"wo":0,"wv":0,"wl":1,"wr":1,"nf":0,"fy":0,"hv":0,"fl":0,"sl":0},"states":[{"id":"idle","name":"Idle","group":"working","duration":4.4,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.18,"pose":{"ty":-1.5},"ease":"inOut"},{"t":0.3,"pose":{},"ease":"inOut"},{"t":0.34,"pose":{"es":0.1},"ease":"inOut"},{"t":0.38,"pose":{},"ease":"inOut"},{"t":0.5,"pose":{"ex":-4,"ty":-1,"bl":-1,"br":-1},"ease":"inOut"},{"t":0.66,"pose":{"ex":-4,"bl":-1,"br":-1},"ease":"inOut"},{"t":0.74,"pose":{"ty":-1.5},"ease":"inOut"},{"t":0.84,"pose":{},"ease":"inOut"},{"t":0.87,"pose":{"es":0.1},"ease":"inOut"},{"t":0.9,"pose":{},"ease":"inOut"},{"t":0.93,"pose":{"es":0.1},"ease":"inOut"},{"t":0.96,"pose":{},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"thinking","name":"Thinking","group":"working","duration":2.67,"track":"think"},{"id":"checking","name":"Checking","group":"working","duration":2.6,"keys":[{"t":0,"pose":{"ey":2,"bl":2.5,"br":2.5,"es":0.8,"ex":-5},"ease":"inOut"},{"t":0.25,"pose":{"ey":2,"bl":2.5,"br":2.5,"es":0.8,"ex":-5},"ease":"inOut"},{"t":0.3,"pose":{"ey":2,"bl":2.5,"br":2.5,"es":0.8},"ease":"inOut"},{"t":0.5,"pose":{"ey":2,"bl":2.5,"br":2.5,"es":0.8},"ease":"inOut"},{"t":0.55,"pose":{"ey":2,"bl":2.5,"br":2.5,"es":0.8,"ex":5},"ease":"inOut"},{"t":0.75,"pose":{"ey":2,"bl":2.5,"br":2.5,"es":0.8,"ex":5},"ease":"inOut"},{"t":0.82,"pose":{"ty":2},"ease":"inOut"},{"t":0.9,"pose":{},"ease":"inOut"},{"t":1,"pose":{"ey":2,"bl":2.5,"br":2.5,"es":0.8,"ex":-5},"ease":"inOut"}]},{"id":"viewing","name":"Viewing","group":"working","duration":3,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.15,"pose":{"es":1.35,"ew":1.35,"s":1.05,"bl":-4,"br":-4},"ease":"inOut"},{"t":0.45,"pose":{"es":1.35,"ew":1.35,"s":1.05,"bl":-4,"br":-4,"ex":-3},"ease":"inOut"},{"t":0.75,"pose":{"es":1.35,"ew":1.35,"s":1.05,"bl":-4,"br":-4,"ex":3},"ease":"inOut"},{"t":0.9,"pose":{},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"recalling","name":"Recalling","group":"working","duration":3.4,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.1,"pose":{"ex":-4,"ey":-4,"bl":-1.5,"br":-3},"ease":"inOut"},{"t":0.2,"pose":{"ex":-4,"ey":-4,"bl":-1.5,"br":-3},"ease":"inOut"},{"t":0.22,"pose":{"ex":-3,"ey":-4.5,"bl":-1.5,"br":-3,"es":0.1},"ease":"inOut"},{"t":0.25,"pose":{"ex":-2,"ey":-5,"bl":-1.5,"br":-3},"ease":"inOut"},{"t":0.35,"pose":{"ex":-2,"ey":-5,"bl":-1.5,"br":-3},"ease":"inOut"},{"t":0.37,"pose":{"ex":-3.5,"ey":-4,"bl":-1.5,"br":-3,"es":0.1},"ease":"inOut"},{"t":0.4,"pose":{"ex":-5,"ey":-3,"bl":-1.5,"br":-3},"ease":"inOut"},{"t":0.5,"pose":{"ex":-5,"ey":-3,"bl":-1.5,"br":-3},"ease":"inOut"},{"t":0.52,"pose":{"ex":-4,"ey":-4,"bl":-1.5,"br":-3,"es":0.1},"ease":"inOut"},{"t":0.55,"pose":{"ex":-3,"ey":-5,"bl":-1.5,"br":-3},"ease":"inOut"},{"t":0.64,"pose":{"ex":-3,"ey":-5,"bl":-1.5,"br":-3},"ease":"inOut"},{"t":0.72,"pose":{},"ease":"inOut"},{"t":0.76,"pose":{"es":0.1},"ease":"inOut"},{"t":0.8,"pose":{},"ease":"inOut"},{"t":0.87,"pose":{"ty":1.5},"ease":"inOut"},{"t":0.93,"pose":{},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"listening","name":"Listening","group":"working","duration":4,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.15,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1},"ease":"inOut"},{"t":0.4,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1},"ease":"inOut"},{"t":0.45,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1,"es":0.1},"ease":"inOut"},{"t":0.52,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1},"ease":"inOut"},{"t":0.62,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1,"ty":1},"ease":"inOut"},{"t":0.7,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1},"ease":"inOut"},{"t":0.9,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"long-message","name":"Long message","group":"working","duration":10,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.06,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1},"ease":"inOut"},{"t":0.18,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1},"ease":"inOut"},{"t":0.2,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1,"es":0.1},"ease":"inOut"},{"t":0.23,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1},"ease":"inOut"},{"t":0.31,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1,"ty":1},"ease":"inOut"},{"t":0.35,"pose":{"bl":-2,"br":-2,"r":-3,"ex":-1},"ease":"inOut"},{"t":0.45,"pose":{"es":0.55,"bl":2,"br":2,"r":-1,"ey":1},"ease":"inOut"},{"t":0.5,"pose":{"es":0.1,"bl":2.5,"br":2.5,"ey":1},"ease":"inOut"},{"t":0.54,"pose":{"es":0.5,"bl":2,"br":2,"ey":1},"ease":"inOut"},{"t":0.61,"pose":{"es":0.1,"bl":3,"br":3,"ey":2,"r":5,"ty":1,"z":1},"ease":"inOut"},{"t":0.8,"pose":{"es":0.1,"bl":3,"br":3,"ey":2,"r":7,"ty":1.5,"z":1},"ease":"inOut"},{"t":0.83,"pose":{"es":1.35,"ew":1.3,"bl":-5,"br":-5,"r":-2,"ty":-6,"sy":1.08,"sx":0.95},"ease":"inOut"},{"t":0.87,"pose":{"es":1.1,"bl":-3,"br":-3,"sy":0.95,"sx":1.04},"ease":"inOut"},{"t":0.91,"pose":{"ex":-3,"bl":-2,"br":-2},"ease":"inOut"},{"t":0.95,"pose":{"ex":3,"bl":-2,"br":-2},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"sleepy","name":"Sleepy","group":"working","duration":4.4,"keys":[{"t":0,"pose":{"es":0.12,"ew":1.1,"bl":3,"br":3,"ey":2,"z":1},"ease":"inOut"},{"t":0.45,"pose":{"es":0.12,"ew":1.1,"bl":3,"br":3,"ey":2,"z":1,"ty":-1.5,"s":1.02},"ease":"inOut"},{"t":0.5,"pose":{"es":0.35,"ew":1.1,"bl":3,"br":3,"ey":2,"z":1,"ty":-1.5,"s":1.02},"ease":"inOut"},{"t":0.56,"pose":{"es":0.12,"ew":1.1,"bl":3,"br":3,"ey":2,"z":1,"ty":-1.5,"s":1.02},"ease":"inOut"},{"t":1,"pose":{"es":0.12,"ew":1.1,"bl":3,"br":3,"ey":2,"z":1},"ease":"inOut"}]},{"id":"wink-smirk","name":"Wink + smirk","group":"celebration","duration":1.5,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.12,"pose":{"wr":0.1,"bl":-3,"br":2,"nf":5,"r":-4,"ty":-2},"ease":"inOut"},{"t":0.2,"pose":{"wr":0.1,"bl":-3.5,"br":2.5,"nf":5.5,"r":-4.5,"ty":-2.5},"ease":"inOut"},{"t":0.62,"pose":{"wr":0.1,"bl":-3,"br":2,"nf":5,"r":-4,"ty":-2},"ease":"inOut"},{"t":0.76,"pose":{"nf":2},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"big-laugh","name":"Big laugh","group":"celebration","duration":2.3,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.1,"pose":{"sy":0.92,"sx":1.05,"es":0.6,"bl":2,"br":2,"r":3},"ease":"out"},{"t":0.22,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"r":-9,"sy":1.06,"sx":0.97},"ease":"back"},{"t":0.27,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"r":-9,"ty":-3.5,"fy":-0.8,"sy":1.03,"sx":1},"ease":"inOut"},{"t":0.32,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"r":-6.708333333333334,"ty":0,"fy":1.4666666666666668,"sy":0.9541666666666666,"sx":1.0366666666666666},"ease":"inOut"},{"t":0.37,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"r":-9,"ty":-2.916666666666667,"fy":-0.6666666666666667,"sy":1.025,"sx":1},"ease":"inOut"},{"t":0.42,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"r":-7.125,"ty":0,"fy":1.2000000000000002,"sy":0.9625,"sx":1.03},"ease":"inOut"},{"t":0.47,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"r":-9,"ty":-2.3333333333333335,"fy":-0.5333333333333334,"sy":1.02,"sx":1},"ease":"inOut"},{"t":0.52,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"r":-7.541666666666667,"ty":0,"fy":0.9333333333333332,"sy":0.9708333333333333,"sx":1.0233333333333334},"ease":"inOut"},{"t":0.57,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"r":-9,"ty":-1.75,"fy":-0.4,"sy":1.015,"sx":1},"ease":"inOut"},{"t":0.62,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"r":-7.958333333333334,"ty":0,"fy":0.6666666666666666,"sy":0.9791666666666666,"sx":1.0166666666666666},"ease":"inOut"},{"t":0.67,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"r":-9,"ty":-1.1666666666666667,"fy":-0.2666666666666667,"sy":1.01,"sx":1},"ease":"inOut"},{"t":0.72,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"r":-8.375,"ty":0,"fy":0.4,"sy":0.9875,"sx":1.01},"ease":"inOut"},{"t":0.84,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"r":2,"sy":0.96,"sx":1.02},"ease":"inOut"},{"t":0.93,"pose":{"es":0.9,"nf":2},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"fill-up","name":"Fill up","group":"celebration","duration":3.2,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.07,"pose":{"ey":5,"bl":2,"br":2,"fl":0,"sl":3},"ease":"inOut"},{"t":0.14,"pose":{"ey":5,"bl":2,"br":2,"fl":0.1,"sl":3},"ease":"inOut"},{"t":0.44,"pose":{"ey":-5,"bl":-4,"br":-4,"es":1.2,"ew":1.1,"fl":0.85,"sl":3.5,"s":1.03},"ease":"inOut"},{"t":0.51,"pose":{"es":0.6,"bl":1,"br":1,"fl":1.1,"sy":0.86,"sx":1.09,"fy":2},"ease":"inOut"},{"t":0.6,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"ty":-14,"sy":1.08,"sx":0.95,"fl":1.1},"ease":"out"},{"t":0.67,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"sy":0.88,"sx":1.09,"fy":2,"fl":1.1},"ease":"in"},{"t":0.75,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"fl":1.1},"ease":"back"},{"t":0.86,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"fl":1.1,"sl":3},"ease":"inOut"},{"t":0.97,"pose":{"fl":-0.06,"sl":3},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"echo-jump","name":"Echo jump","group":"celebration","duration":2.2,"echo":true,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.11,"pose":{"sy":0.8,"sx":1.12,"es":0.6,"bl":2,"br":2,"fy":2},"ease":"out"},{"t":0.25,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"tx":-11,"ty":-24,"r":-8,"sy":1.05,"sx":0.97},"ease":"out"},{"t":0.37,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"tx":-5,"sy":0.84,"sx":1.11,"fy":2},"ease":"in"},{"t":0.51,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"tx":11,"ty":-24,"r":8,"sy":1.05,"sx":0.97},"ease":"out"},{"t":0.63,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3,"tx":3,"sy":0.84,"sx":1.11,"fy":2},"ease":"in"},{"t":0.73,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3},"ease":"back"},{"t":0.88,"pose":{"hv":1,"nf":5,"bl":-3,"br":-3},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"got-it","name":"Got it","group":"moment","duration":1.35,"track":"gotit"},{"id":"oops","name":"Oops","group":"moment","duration":2.4,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.15,"pose":{"sy":0.9,"sx":1.07,"bl":3,"br":3,"ey":3,"es":0.7,"ex":-1},"ease":"inOut"},{"t":0.33,"pose":{"sy":0.9,"sx":1.07,"bl":3,"br":3,"ey":3,"es":0.7,"ex":-1},"ease":"inOut"},{"t":0.37,"pose":{"sy":0.9,"sx":1.07,"bl":3,"br":3,"ey":3,"es":0.1,"ex":-1},"ease":"inOut"},{"t":0.42,"pose":{"sy":0.9,"sx":1.07,"bl":3,"br":3,"ey":3,"es":0.7,"ex":-1},"ease":"inOut"},{"t":0.55,"pose":{"sy":0.9,"sx":1.07,"bl":3,"br":3,"ey":3,"es":0.7,"ex":-1},"ease":"inOut"},{"t":0.65,"pose":{"ty":-3,"sy":1.04,"sx":0.97,"bl":-1,"br":-1},"ease":"inOut"},{"t":0.75,"pose":{},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"hop","name":"Hop","group":"moment","duration":0.7,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.2,"pose":{"sy":0.9,"sx":1.08},"ease":"inOut"},{"t":0.45,"pose":{"ty":-9,"sy":1.08,"sx":0.95,"bl":-3,"br":-3,"es":1.15},"ease":"inOut"},{"t":0.7,"pose":{"sy":0.93,"sx":1.05},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"look","name":"Look","group":"moment","duration":1.4,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.15,"pose":{"ex":-5},"ease":"inOut"},{"t":0.4,"pose":{"ex":-5},"ease":"inOut"},{"t":0.48,"pose":{"es":0.1},"ease":"inOut"},{"t":0.56,"pose":{"ex":5},"ease":"inOut"},{"t":0.82,"pose":{"ex":5},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"head-tilt","name":"Head tilt","group":"moment","duration":1.2,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.25,"pose":{"r":-8,"bl":-3,"br":-3,"es":1.2,"ex":-1},"ease":"inOut"},{"t":0.75,"pose":{"r":-8,"bl":-3,"br":-3,"es":1.2,"ex":-1},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]},{"id":"wiggle","name":"Wiggle","group":"moment","duration":0.7,"keys":[{"t":0,"pose":{},"ease":"inOut"},{"t":0.2,"pose":{"r":5,"sy":0.98},"ease":"inOut"},{"t":0.4,"pose":{"r":-5},"ease":"inOut"},{"t":0.6,"pose":{"r":4},"ease":"inOut"},{"t":0.8,"pose":{"r":-2},"ease":"inOut"},{"t":1,"pose":{},"ease":"inOut"}]}],"tracks":{"think":{"duration":2.6700000000000004,"fps":30,"frames":81,"cloud":true,"values":{"brows":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1.881,4.63,5,5,5,5,5,5,5,5,5,5,5,5,4.909,4.414,3.614,2.65,1.665,0.8,0.199,0,0],"eyes":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1.163,1.348,1.35,1.35,1.35,1.35,1.35,1.35,1.35,1.35,1.35,1.35,1.35,1.35,0.751,0.116,0.356,0.796,1,1,1,1,1],"form":[0,0.014,0.056,0.129,0.232,0.359,0.5,0.641,0.768,0.871,0.944,0.986,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1.222,1.444,1.667,1.889,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],"gaze":[0,-0.079,-0.296,-0.625,-1.037,-1.505,-2,-2.495,-2.963,-3.375,-3.704,-3.921,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-2.963,-1.037,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"lid":[0,0.017,0.033,0.05,0.067,0.083,0.1,0.117,0.133,0.15,0.167,0.183,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.089,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"look":[0,0.079,0.296,0.625,1.037,1.505,2,2.495,2.963,3.375,3.704,3.921,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,3.726,2.99,1.926,0.664,-0.664,-1.926,-2.99,-3.726,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-2.963,-1.037,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"rise":[0,-0.001,-0.002,-0.005,-0.008,-0.011,-0.015,-0.019,-0.022,-0.025,-0.028,-0.029,-0.03,-0.03,-0.029,-0.027,-0.025,-0.022,-0.019,-0.017,-0.013,-0.011,-0.008,-0.005,-0.003,-0.002,-0.0,0,-0.0,-0.002,-0.003,-0.005,-0.008,-0.011,-0.013,-0.017,-0.019,-0.022,-0.025,-0.027,-0.029,-0.03,-0.03,-0.029,-0.028,-0.025,-0.022,-0.019,-0.015,-0.011,-0.007,-0.004,-0.001,0.002,0.003,0.003,0.002,0,-0.015,-0.043,-0.073,-0.089,-0.083,-0.061,-0.034,-0.01,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"tall":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0.94,0.903,0.949,1.01,1.042,1.038,1.018,1.002,1,1,1,1,1,1],"tilt":[0,0.098,0.37,0.781,1.296,1.881,2.5,3.119,3.704,4.219,4.63,4.902,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,4.057,2.085,0.37,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"wave":[0,0,0,0,0,0,0,0,0,0,0,0,0,0.2,0.4,0.6,0.8,1,1.2,1.4,1.6,1.8,2,2.2,2.4,2.6,2.8,3,3.2,3.4,3.6,3.8,4,4.2,4.4,4.6,4.8,5,5.2,5.4,5.6,5.8,6,6.2,6.4,6.6,6.8,7,7.2,7.4,7.6,7.8,8,8.2,8.4,8.6,8.8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9],"wide":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1.048,1.078,1.046,1.002,0.978,0.979,0.989,0.999,1,1,1,1,1,1],"wobble":[0,0,0,0,0,0,0,0,0,0,0,0,0,0.167,0.333,0.5,0.667,0.833,1,1.167,1.333,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1,0.5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},"gotit":{"duration":1.3499999999999999,"fps":30,"frames":41,"cloud":false,"values":{"brows":[0,0,0,0,0.429,1.393,2.405,2.98,3,3,3,3,3,3,2.933,2.688,2.31,1.847,1.35,0.868,0.45,0.146,0.004,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"cheek":[0,0,0,0,0,0,0,0,0,0,0.167,0.333,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.458,0.375,0.292,0.208,0.125,0.042],"gaze":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.121,1.125,2.24,2.378,1.375,0.26,0.121,1.125,2.24,2.378,1.375,0.26,0,0,0,0,0,0,0,0,0,0],"rise":[0,0,0,0,-0.008,-0.026,-0.048,-0.065,-0.07,-0.056,-0.033,-0.01,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"tall":[1,0.978,0.941,0.93,0.978,1.053,1.1,1.093,1.059,1.02,0.976,0.924,0.886,0.888,0.946,1.016,1.045,1.036,1.012,0.992,0.965,0.943,0.945,0.977,1.011,1.017,0.99,0.958,0.952,0.973,1,1.012,1.009,1.002,1,1,1,1,1,1,1],"wide":[1,1.018,1.049,1.06,1.027,0.974,0.94,0.942,0.964,0.99,1.024,1.065,1.095,1.095,1.051,0.999,0.976,0.979,0.993,1.005,1.023,1.037,1.037,1.017,0.996,0.991,1.007,1.025,1.03,1.027,1.02,1.013,1.006,1.001,1,1,1,1,1,1,1]}}},"cloud":{"points":[61.63,29.85,62.15,28.7,62.91,27.72,63.8,26.86,64.78,26.11,65.82,25.45,66.91,24.9,68.05,24.45,69.22,24.1,70.41,23.85,71.62,23.72,72.84,23.69,74.05,23.78,75.25,23.99,76.43,24.31,77.58,24.74,78.68,25.27,79.73,25.92,80.71,26.65,81.63,27.48,82.48,28.39,83.24,29.38,83.92,30.43,84.51,31.54,85,32.69,85.4,33.89,85.69,35.12,85.87,36.37,85.92,37.63,85.79,38.89,85.38,40.07,86.51,39.64,87.72,39.51,88.94,39.56,90.14,39.74,91.32,40.05,92.47,40.46,93.58,40.98,94.65,41.59,95.66,42.3,96.61,43.09,97.48,43.97,98.28,44.92,98.99,45.95,99.6,47.04,100.12,48.19,100.53,49.38,100.84,50.6,101.04,51.85,101.12,53.12,101.1,54.38,100.97,55.64,100.74,56.88,100.4,58.1,99.97,59.28,99.43,60.42,98.81,61.5,98.08,62.52,97.25,63.45,96.31,64.24,95.21,64.77,96.31,65.3,97.25,66.1,98.08,67.03,98.81,68.04,99.43,69.13,99.97,70.26,100.4,71.45,100.74,72.66,100.97,73.9,101.1,75.16,101.12,76.43,101.04,77.69,100.84,78.94,100.53,80.16,100.12,81.35,99.6,82.5,98.99,83.59,98.28,84.62,97.48,85.57,96.61,86.45,95.66,87.25,94.65,87.95,93.58,88.57,92.47,89.08,91.32,89.49,90.14,89.8,88.94,89.99,87.72,90.03,86.51,89.9,85.38,89.47,85.79,90.65,85.92,91.91,85.87,93.17,85.69,94.43,85.4,95.65,85,96.85,84.51,98.01,83.92,99.11,83.24,100.16,82.48,101.15,81.63,102.06,80.71,102.89,79.73,103.63,78.68,104.27,77.58,104.81,76.43,105.24,75.25,105.55,74.05,105.76,72.84,105.85,71.62,105.82,70.41,105.69,69.22,105.45,68.05,105.1,66.91,104.64,65.82,104.09,64.78,103.44,63.8,102.68,62.91,101.82,62.15,100.84,61.63,99.7,61.12,100.84,60.36,101.82,59.47,102.68,58.49,103.44,57.45,104.09,56.35,104.64,55.22,105.1,54.05,105.45,52.85,105.69,51.64,105.82,50.43,105.85,49.21,105.76,48.01,105.55,46.84,105.24,45.69,104.81,44.59,104.27,43.54,103.63,42.55,102.89,41.63,102.06,40.79,101.15,40.03,100.16,39.35,99.11,38.76,98.01,38.26,96.85,37.87,95.65,37.57,94.43,37.39,93.17,37.35,91.91,37.48,90.65,37.89,89.47,36.75,89.9,35.55,90.03,34.33,89.99,33.13,89.8,31.95,89.49,30.8,89.08,29.68,88.57,28.62,87.95,27.61,87.25,26.66,86.45,25.79,85.57,24.99,84.62,24.28,83.59,23.66,82.5,23.15,81.35,22.73,80.16,22.43,78.94,22.23,77.69,22.14,76.43,22.17,75.16,22.3,73.9,22.53,72.66,22.87,71.45,23.3,70.26,23.83,69.13,24.46,68.04,25.19,67.03,26.01,66.1,26.96,65.3,28.06,64.77,26.96,64.24,26.01,63.45,25.19,62.52,24.46,61.5,23.83,60.42,23.3,59.28,22.87,58.1,22.53,56.88,22.3,55.64,22.17,54.38,22.14,53.12,22.23,51.85,22.43,50.6,22.73,49.38,23.15,48.19,23.66,47.04,24.28,45.95,24.99,44.92,25.79,43.97,26.66,43.09,27.61,42.3,28.62,41.59,29.68,40.98,30.8,40.46,31.95,40.05,33.13,39.74,34.33,39.56,35.55,39.51,36.75,39.64,37.89,40.07,37.48,38.89,37.35,37.63,37.39,36.37,37.57,35.12,37.87,33.89,38.26,32.69,38.76,31.54,39.35,30.43,40.03,29.38,40.79,28.39,41.63,27.48,42.55,26.65,43.54,25.92,44.59,25.27,45.69,24.74,46.84,24.31,48.01,23.99,49.21,23.78,50.43,23.69,51.64,23.72,52.85,23.85,54.05,24.1,55.22,24.45,56.35,24.9,57.45,25.45,58.49,26.11,59.47,26.86,60.36,27.72,61.12,28.7],"faceScale":0.9,"faceDrop":0},"outline":[97.8047,20.4133,97.8047,21.7184,97.8047,23.0234,97.8047,24.3285,97.8047,25.6336,97.8047,26.9386,97.8047,28.2437,97.8047,29.5487,97.8047,30.8538,97.8047,32.1589,97.8047,33.4639,97.8047,34.769,97.8047,36.0741,97.8047,37.3791,97.8047,38.6842,97.8047,39.9893,97.8047,41.2943,97.8047,42.5994,97.8047,43.9044,97.8047,45.2095,97.8047,46.5146,97.8047,47.8196,97.8047,49.1247,97.8047,50.4298,97.8047,51.7348,97.8047,53.0399,97.8047,54.345,97.8047,55.65,97.8047,56.9551,97.8047,58.2602,97.8047,59.5652,97.8047,60.8703,97.8047,62.1753,97.8047,63.4804,97.8047,64.7855,97.8047,66.0905,97.8047,67.3956,97.8047,68.7007,97.8047,70.0057,97.8047,71.3108,97.8047,72.6159,97.8047,73.9209,97.8047,75.226,97.8047,76.5311,97.8047,77.8361,97.8047,79.1412,97.8047,80.4462,97.8047,81.7513,97.8047,83.0564,97.8047,84.3614,97.8047,85.6665,97.8047,86.9716,97.8047,88.2766,97.8047,89.5817,97.8047,90.8867,97.8047,92.1918,97.8047,93.4969,97.8047,94.8019,97.8047,96.107,97.8047,97.4121,97.8047,98.7171,97.8353,100.0097,98.7464,100.9442,99.6574,101.8787,100.5684,102.8132,101.4794,103.7476,102.3904,104.6821,103.3014,105.6166,104.2124,106.5511,105.1235,107.4855,106.0345,108.42,106.9455,109.3545,107.8565,110.289,108.7675,111.2234,107.7507,111.345,106.4456,111.345,105.1406,111.345,103.8355,111.345,102.5304,111.345,101.2254,111.345,99.9203,111.345,98.6152,111.345,97.3102,111.345,96.0051,111.345,94.7001,111.345,93.395,111.345,92.0899,111.345,90.7849,111.345,89.4798,111.345,88.1747,111.345,86.8697,111.345,85.5646,111.345,84.2595,111.345,82.9545,111.345,81.6494,111.345,80.3443,111.345,79.0393,111.345,77.7342,111.345,76.4292,111.345,75.1241,111.345,73.819,111.345,72.514,111.345,71.2089,111.345,69.9038,111.345,68.5988,111.345,67.2937,111.345,65.9886,111.345,64.6837,111.3294,63.3798,111.2771,62.0778,111.1879,60.7789,111.0615,59.4842,110.8979,58.1947,110.6973,56.9115,110.4596,55.6357,110.185,54.3683,109.8737,53.1105,109.5258,51.8633,109.1417,50.6277,108.7217,49.4048,108.2661,48.1956,107.7754,47.001,107.25,45.8221,106.6903,44.6598,106.0968,43.5151,105.4702,42.3889,104.8109,41.282,104.1196,40.1954,103.3968,39.13,102.6433,38.0865,101.8595,37.0659,101.0462,36.069,100.2041,35.0964,99.3339,34.1491,98.4364,33.2277,97.5121,32.3331,96.562,31.466,95.5867,30.627,94.5871,29.817,93.5639,29.0365,92.518,28.2863,91.4502,27.5669,90.3613,26.8791,89.2523,26.2234,88.124,25.6004,86.9772,25.0107,85.8131,24.4547,84.6324,23.933,83.4362,23.4462,82.2254,22.9945,81.0011,22.5784,79.7641,22.1983,78.5157,21.8544,77.2568,21.5471,75.9885,21.2766,74.7118,21.043,73.4279,20.8464,72.1378,20.687,70.8425,20.5646,69.5433,20.4794,68.241,20.4312,66.9369,20.4198,65.6319,20.4451,64.3271,20.5074,63.0236,20.6066,61.7224,20.743,60.4245,20.9165,59.1311,21.1271,57.8432,21.3747,56.5618,21.6592,55.2882,21.9804,54.0233,22.338,52.7683,22.7318,51.5241,23.1614,50.2918,23.6265,49.0725,24.1266,47.8671,24.6613,46.6767,25.2302,45.5021,25.8325,44.3445,26.468,43.2046,27.136,42.0835,27.8358,40.982,28.5669,39.901,29.3288,38.8414,30.1205,37.804,30.9416,36.7897,31.7913,35.7992,32.6689,34.8334,33.5738,33.893,34.505,32.9787,35.462,32.0915,36.4439,31.2318,37.45,30.4006,38.4793,29.5984,39.5312,28.826,40.6047,28.084,41.6991,27.3731,42.8134,26.6938,43.9468,26.0469,45.0983,25.4328,46.267,24.8521,47.4519,24.3053,48.6522,23.793,49.8667,23.3154,51.0945,22.8733,52.3346,22.4669,53.586,22.0965,54.8475,21.7624,56.1182,21.465,57.3969,21.2043,58.6826,20.9806,59.9742,20.7941,61.2707,20.6446,62.5708,20.5323,63.8737,20.457,65.1781,20.4187,66.4832,20.4133,67.7882,20.4133,69.0933,20.4133,70.3984,20.4133,71.7034,20.4133,73.0085,20.4133,74.3136,20.4133,75.6186,20.4133,76.9237,20.4133,78.2287,20.4133,79.5338,20.4133,80.8389,20.4133,82.1439,20.4133,83.449,20.4133,84.7541,20.4133,86.0591,20.4133,87.3642,20.4133,88.6693,20.4133,89.9743,20.4133,91.2794,20.4133,92.5845,20.4133,93.8895,20.4133,95.1946,20.4133,96.4996,20.4133]};

const REST = MOTION.defaults, STATES = MOTION.states, BY_ID = Object.fromEntries(STATES.map(s => [s.id, s]));
const COLORS = { body: "#F29B6F", line: "#391905", lavender: "#DABDFF", light: "#EBDCFF" };
const MARK = "M97.8047 20.4133L97.8047 99.9783L108.886 111.345L65.8848 111.345C40.7748 111.345 20.4191 90.989 20.4191 65.879C20.4191 40.769 40.7754 20.4132 65.8854 20.4133L97.8047 20.4133Z";
const EASE = {
  inOut: t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2,
  out: t => 1 - (1 - t) ** 3, in: t => t * t,
  back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2, linear: t => t,
};
const clamp = x => Math.min(1, Math.max(0, x)), lerp = (a, b, u) => a + (b - a) * u;
const mix = (a, b, u) => { const o = {}; for (const c in REST) o[c] = lerp(a[c], b[c], u); return o; };

// Pose at a point in a state, p from 0 to 1.
function poseAt(state, p) {
  if (state.track) return trackPose(MOTION.tracks[state.track], p);
  const k = state.keys; let i = 0;
  while (i < k.length - 2 && p > k[i + 1].t) i++;
  const a = k[i], b = k[i + 1];
  return mix({ ...REST, ...a.pose }, { ...REST, ...b.pose }, EASE[b.ease](clamp((p - a.t) / (b.t - a.t || 1))));
}
// Thinking and Got it are frame-by-frame tracks rather than keys.
function trackPose(h, p) {
  const t = p * h.duration * h.fps, i = Math.min(Math.floor(t), h.frames - 1), j = Math.min(i + 1, h.frames - 1);
  const g = (n, rest = 0) => h.values[n] ? lerp(h.values[n][i], h.values[n][j], t - i) : rest;
  const k = .75, cheek = g("cheek"), lid = g("lid") * 1.1, o = { ...REST };
  o.bl = o.br = -g("brows") * k; o.ex = g("look") * k;
  o.ey = g("gaze") * k - cheek * 3.88 + lid * 3.88;
  o.es = g("eyes", 1) * (1 - cheek) * (1 - lid);
  o.ty = g("rise") * 176 * .63; o.sy = g("tall", 1); o.sx = g("wide", 1); o.r = g("tilt"); o.s = g("size", 1);
  o.wo = g("wobble") * .63; o.wv = g("wave");
  if (h.cloud) o.mc = Math.max(0, 1 - Math.abs(g("form") - 1));
  return o;
}

// The shapes for a pose, as lists of points.
const SQUARE = [[-3.88, -3.88], [0, -3.88], [3.88, -3.88], [3.88, 3.88], [0, 3.88], [-3.88, 3.88]];
const HAPPY = [[-6.6, 1.9], [0, -4.7], [6.6, 1.9], [4, 4.5], [0, .5], [-4, 4.5]];
const eye = (o, centre, wink) => SQUARE.map((q, i) => [
  lerp(q[0], HAPPY[i][0], o.hv) * o.ew + centre + o.ex,
  lerp(q[1], HAPPY[i][1], o.hv) * o.es * wink + 60.24 + o.ey]);
function outline(o, wave) {
  if (o.mc < .001 && Math.abs(o.wo) < .001) return null;       // null: the original mark
  const own = MOTION.outline, cloud = MOTION.cloud.points, n = own.length / 2, q = Math.min(1, o.mc), pts = [];
  for (let i = 0; i < n; i++) {
    const x = lerp(own[2 * i], cloud[2 * i], q), y = lerp(own[2 * i + 1], cloud[2 * i + 1], q);
    const dx = x - 61.7, dy = y - 64.8, d = Math.max(Math.hypot(dx, dy), 1), k = o.wo * Math.sin(12 * Math.PI * i / n + wave);
    pts.push([x + dx / d * k, y + dy / d * k]);
  }
  return pts;
}
function shapes(o, state, t) {
  const brow = x => 40.99 + o.bl + (o.br - o.bl) * (x - 21.9907) / 70.2798;     // both brows sit on one straight line
  const f = {
    pose: o, body: outline(o, state.track ? o.wv : t * 28),
    leftBrow: [[32.0542, 66.249], [32.0542, 50.9395], [21.9907, brow(21.9907)], [61.958, brow(61.958)]],
    rightBrow: [[73.4121, 91.9954 - o.nf], [62.3667, 91.9954], [62.3667, 50.9395], [52.3032, brow(52.3032)], [92.2705, brow(92.2705)]],
    leftEye: eye(o, 47.22, o.wl), rightEye: eye(o, 77.62, o.wr), fill: [], echoes: [null, null],
    sleep: [0, 1, 2].map(i => { const p = (t / 1.6 + i / 3) % 1; return [96 + p * 10 + Math.sin(p * 6) * 2, 28 - p * 20, o.z * (p < .15 ? p / .15 : 1 - p)]; }),
  };
  if (o.fl > .001) {
    f.fill.push([10, 125]);
    for (let x = 10; x <= 116; x += 4) f.fill.push([x, 114 - o.fl * 96 + o.sl * Math.sin(x / 15 + t * 9)]);
    f.fill.push([116, 125]);
  }
  if (state.echo) f.echoes = [.07, .14].map(delay => {
    const q = poseAt(state, Math.max(0, t - delay) / state.duration);
    return Math.hypot(q.tx - o.tx, q.ty - o.ty) > .6 ? q : null;
  });
  return f;
}

const d = (pts, close = true) => pts.length ? "M" + pts.map(p => p[0].toFixed(2) + " " + p[1].toFixed(2)).join("L") + (close ? "Z" : "") : "";
// Moves, turns and squashes around the bottom of the bubble.
const place = q => `translate(${64 + q.tx} ${111 + q.ty}) rotate(${q.r}) scale(${q.s * q.sx} ${q.s * q.sy}) translate(-64 -111)`;

const TEMPLATE = document.createElement("template");
TEMPLATE.innerHTML = `<style>:host{display:inline-block;width:120px;aspect-ratio:1;vertical-align:middle}:host([hidden]){display:none}svg{display:block;width:100%;height:100%;overflow:visible}</style>
<svg viewBox="-18 -16 164 164" aria-hidden="true" focusable="false"><defs><clipPath id="c"><path id="cp"/></clipPath></defs>
<path id="e1" fill="${COLORS.light}"/><path id="e0" fill="${COLORS.lavender}"/>
<g id="agent"><path id="body" fill="${COLORS.body}"/><path id="fill" fill="${COLORS.lavender}" clip-path="url(#c)"/>
<g id="face"><g fill="none" stroke="${COLORS.line}" stroke-width="5.05175"><path id="rb"/><path id="lb"/></g><g fill="${COLORS.line}"><path id="le"/><path id="re"/></g></g>
<g fill="${COLORS.line}"><rect id="z0" width="4" height="4"/><rect id="z1" width="3" height="3"/><rect id="z2" width="2.2" height="2.2"/></g></g></svg>`;

// One clock for every mascot on the page. It stops when none is moving.
const live = new Set(); let last = 0, ticking = 0;
function tick(now) {
  const dt = Math.min(.1, Math.max(0, (now - last) / 1000)); last = now;
  for (const m of live) m._advance(dt);
  ticking = live.size ? requestAnimationFrame(tick) : 0;
}
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
// With Reduce Motion on, a working state holds this one clear moment.
const STILL = { thinking: .5, checking: .4, viewing: .3, recalling: .15, listening: .25, "long-message": .1, sleepy: .1 };

class AgentMascot extends HTMLElement {
  static observedAttributes = ["state", "paused", "label"];
  static states = STATES.map(({ id, name, group, duration }) => ({ id, name, group, duration }));
  /** One frame as points, for tests. */
  static frame(id, p) { const s = BY_ID[id]; return shapes(poseAt(s, p), s, p * s.duration); }

  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" }); root.append(TEMPLATE.content.cloneNode(true));
    this._el = Object.fromEntries([...root.querySelectorAll("[id]")].map(e => [e.id, e]));
    this._home = this._state = STATES[0]; this._pose = { ...REST }; this._from = this._pose;
    this._time = 0; this._blend = 1; this._length = .45; this._seen = true;
    this._watch = () => this._refresh();
  }
  connectedCallback() {
    this._label();
    this._eyeball = new IntersectionObserver(e => { this._seen = e[e.length - 1].isIntersecting; this._refresh(); });
    this._eyeball.observe(this); reduced.addEventListener("change", this._watch);
    this._draw(this._pose); this._refresh();
  }
  disconnectedCallback() { this._eyeball.disconnect(); reduced.removeEventListener("change", this._watch); live.delete(this); }
  attributeChangedCallback(name, before, now) {
    if (name === "state") { if (now !== before) this.play(now || "idle"); }
    else if (name === "label") this._label(); else this._refresh();
  }

  get state() { return this._state.id; }
  set state(id) { this.setAttribute("state", id); }
  /** Plays a state now. Celebrations and moments play once, then go back to the working state, unless `loop` is set. */
  play(id) {
    const next = BY_ID[id];
    if (!next) { console.warn(`agent-mascot: there is no state called "${id}". Use one of: ${Object.keys(BY_ID).join(", ")}`); return; }
    const working = next.group === "working";
    if (working) this._home = next;
    else if (reduced.matches) return;                          // a quick celebration has no still version
    this._from = this._pose; this._blend = 0; this._time = 0; this._length = working ? .45 : .16;
    this._state = next;
    this.dispatchEvent(new CustomEvent("statechange", { detail: { state: next.id, name: next.name }, bubbles: true }));
    this._refresh();
  }

  _label() {
    const text = this.getAttribute("label");
    if (text) { this.setAttribute("role", "img"); this.setAttribute("aria-label", text); this.removeAttribute("aria-hidden"); }
    else { this.removeAttribute("role"); this.removeAttribute("aria-label"); this.setAttribute("aria-hidden", "true"); }
  }
  _refresh() {
    if (!this.isConnected) return;
    if (reduced.matches) {
      live.delete(this); this._state = this._home; this._blend = 1;
      this._time = (STILL[this._state.id] || 0) * this._state.duration;
      this._draw(this._pose = poseAt(this._state, this._time / this._state.duration)); return;
    }
    if (!this._seen || this.hasAttribute("paused")) { live.delete(this); return; }
    live.add(this);
    if (!ticking) { last = performance.now(); ticking = requestAnimationFrame(tick); }
  }
  _advance(seconds) {
    const speed = parseFloat(this.getAttribute("speed")), dt = seconds * (speed > 0 ? speed : 1);
    this._time += dt;
    if (this._time >= this._state.duration) {
      if (this._state.group === "working") this._time %= this._state.duration;
      else this.play((this.hasAttribute("loop") ? this._state : this._home).id);
    }
    let o = poseAt(this._state, clamp(this._time / this._state.duration));
    if (this._blend < 1) { this._blend = Math.min(1, this._blend + dt / this._length); o = mix(this._from, o, EASE.inOut(this._blend)); }
    this._draw(this._pose = o);
  }
  _draw(o) {
    const e = this._el, f = shapes(o, this._state, this._time), body = f.body ? d(f.body) : MARK, set = (el, k, v) => { if (el["$" + k] !== v) el.setAttribute(k, el["$" + k] = v); };
    set(e.body, "d", body); set(e.fill, "d", d(f.fill)); if (f.fill.length) set(e.cp, "d", body);
    set(e.lb, "d", d(f.leftBrow, false)); set(e.rb, "d", d(f.rightBrow, false)); set(e.le, "d", d(f.leftEye)); set(e.re, "d", d(f.rightEye));
    const fs = 1 + (MOTION.cloud.faceScale - 1) * o.mc;
    set(e.face, "transform", `translate(64.65 ${62.8 + MOTION.cloud.faceDrop * o.mc + o.fy}) scale(${fs}) translate(-64.65 -62.8)`);
    set(e.agent, "transform", place(o));
    f.echoes.forEach((q, i) => { set(e["e" + i], "d", q ? MARK : ""); if (q) set(e["e" + i], "transform", place(q)); });
    f.sleep.forEach(([x, y, a], i) => { const z = e["z" + i]; set(z, "opacity", a); if (a) { set(z, "x", x); set(z, "y", y); } });
  }
}
customElements.define("agent-mascot", AgentMascot);
window.AgentMascot = AgentMascot;
})();
