import{r as c,j as o}from"./index-DlFqrWSC.js";function y(a){const[n]=c.useState(a),[e,r]=c.useState(()=>m(window.location.hash)??n);c.useEffect(()=>{const s=()=>{const l=m(window.location.hash);r(l??n)};return window.addEventListener("hashchange",s),()=>window.removeEventListener("hashchange",s)},[n]);const i=c.useCallback(s=>{r(l=>{const d={...l,...s},p=new URL(window.location.href);return p.searchParams.delete("reference"),p.hash=h(d),window.history.replaceState(null,"",p),d})},[]);return[e,i]}function j(a){return`#${h(a)}`}function h(a){const n=JSON.stringify(a);return btoa(unescape(encodeURIComponent(n)))}function m(a){const n=a.replace(/^#/,"");if(!n)return null;try{const e=JSON.parse(decodeURIComponent(escape(atob(n))));return typeof e.language!="string"||typeof e.source!="string"?null:{language:e.language,source:e.source,input:e.input??""}}catch{return null}}var C=Object.assign(({size:a="1em",className:n,title:e,...r})=>o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:a,height:a,viewBox:"0 0 256 256",role:e?"img":"presentation","aria-label":e,"aria-hidden":e?void 0:!0,className:n,...r,children:o.jsx("path",{fill:"currentColor",d:"m228.24 219.76l-51.38-51.38a86.15 86.15 0 1 0-8.48 8.48l51.38 51.38a6 6 0 0 0 8.48-8.48M38 112a74 74 0 1 1 74 74a74.09 74.09 0 0 1-74-74"})}),{__source:"ph:magnifying-glass-light",__viewBox:"0 0 256 256",__group:"ui-controls",__consumerName:"search",displayName:"UiSearch"}),k=Object.assign(({size:a="1em",className:n,title:e,...r})=>o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:a,height:a,viewBox:"0 0 24 24",role:e?"img":"presentation","aria-label":e,"aria-hidden":e?void 0:!0,className:n,...r,children:o.jsx("path",{fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M7 7h10v10M7 17L17 7"})}),{__source:"lucide:arrow-up-right",__viewBox:"0 0 24 24",__group:"ui-controls",__consumerName:"arrow-up-right",displayName:"UiArrowUpRight"}),U=Object.assign(({size:a="1em",className:n,title:e,style:r,...i})=>{const s=typeof n=="string"&&/\btext-/.test(n)||r&&r.color!=null?r:{color:"#059669",...r};return o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:a,height:a,viewBox:"0 0 256 256",role:e?"img":"presentation","aria-label":e,"aria-hidden":e?void 0:!0,className:n,style:s,...i,children:o.jsx("path",{fill:"currentColor",d:"m228.24 76.24l-128 128a6 6 0 0 1-8.48 0l-56-56a6 6 0 0 1 8.48-8.48L96 191.51L219.76 67.76a6 6 0 0 1 8.48 8.48"})})},{__source:"ph:check-light",__viewBox:"0 0 256 256",__group:"approval-review",__consumerName:"check",__defaultColor:"#059669",displayName:"UiCheck"});Object.assign(({size:a="1em",className:n,title:e,style:r,...i})=>{const s=typeof n=="string"&&/\btext-/.test(n)||r&&r.color!=null?r:{color:"#059669",...r};return o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:a,height:a,viewBox:"0 0 256 256",role:e?"img":"presentation","aria-label":e,"aria-hidden":e?void 0:!0,className:n,style:s,...i,children:o.jsx("path",{fill:"currentColor",d:"M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m45.66 85.66l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 11.32"})})},{__source:"ph:check-circle-fill",__viewBox:"0 0 256 256",__group:"approval-review",__consumerName:"check",__defaultColor:"#059669",displayName:"UiCheckFilled"});var B=Object.assign(({size:a="1em",className:n,title:e,...r})=>o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:a,height:a,viewBox:"0 0 16 16",role:e?"img":"presentation","aria-label":e,"aria-hidden":e?void 0:!0,className:n,...r,children:o.jsx("g",{fill:"none",children:o.jsx("path",{d:"M13.5 7.13397C14.1667 7.51888 14.1667 8.48112 13.5 8.86602L4.5 14.0622C3.83333 14.4471 3 13.966 3 13.1962L3 2.80385C3 2.03405 3.83333 1.55292 4.5 1.93782L13.5 7.13397Z",fill:"#F2FCF3",stroke:"#208A3C"})})}),{__source:"jb-expui-run:run",__viewBox:"0 0 16 16",__group:"runtime-process",__consumerName:"play",displayName:"UiPlay"}),N=Object.assign(({size:a="1em",className:n,title:e,...r})=>o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:a,height:a,viewBox:"0 0 256 256",role:e?"img":"presentation","aria-label":e,"aria-hidden":e?void 0:!0,className:n,...r,children:o.jsx("path",{fill:"currentColor",d:"M216 34H88a6 6 0 0 0-6 6v42H40a6 6 0 0 0-6 6v128a6 6 0 0 0 6 6h128a6 6 0 0 0 6-6v-42h42a6 6 0 0 0 6-6V40a6 6 0 0 0-6-6m-54 176H46V94h116Zm48-48h-36V88a6 6 0 0 0-6-6H94V46h116Z"})}),{__source:"ph:copy-light",__viewBox:"0 0 256 256",__group:"files-code",__consumerName:"copy",displayName:"UiCopy"});Object.assign(({size:a="1em",className:n,title:e,...r})=>o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:a,height:a,viewBox:"0 0 256 256",role:e?"img":"presentation","aria-label":e,"aria-hidden":e?void 0:!0,className:n,...r,children:o.jsx("path",{fill:"currentColor",d:"M216 32H88a8 8 0 0 0-8 8v40H40a8 8 0 0 0-8 8v128a8 8 0 0 0 8 8h128a8 8 0 0 0 8-8v-40h40a8 8 0 0 0 8-8V40a8 8 0 0 0-8-8m-8 128h-32V88a8 8 0 0 0-8-8H96V48h112Z"})}),{__source:"ph:copy-fill",__viewBox:"0 0 256 256",__group:"files-code",__consumerName:"copy",displayName:"UiCopyFilled"});var S=Object.assign(({size:a="1em",className:n,title:e,...r})=>o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:a,height:a,viewBox:"0 0 256 256",role:e?"img":"presentation","aria-label":e,"aria-hidden":e?void 0:!0,className:n,...r,children:o.jsx("path",{fill:"currentColor",d:"M39.91 128a27.7 27.7 0 0 1 9.49 11.13C54 148.62 54 160.51 54 172c0 24.27 1.21 38 26 38a6 6 0 0 1 0 12c-16.88 0-27.81-5.6-33.4-17.13C42 195.38 42 183.49 42 172c0-24.27-1.21-38-26-38a6 6 0 0 1 0-12c24.79 0 26-13.73 26-38c0-11.49 0-23.38 4.6-32.87C52.19 39.6 63.12 34 80 34a6 6 0 0 1 0 12c-24.79 0-26 13.73-26 38c0 11.49 0 23.38-4.6 32.87A27.7 27.7 0 0 1 39.91 128M240 122c-24.79 0-26-13.73-26-38c0-11.49 0-23.38-4.6-32.87C203.81 39.6 192.88 34 176 34a6 6 0 0 0 0 12c24.79 0 26 13.73 26 38c0 11.49 0 23.38 4.6 32.87a27.7 27.7 0 0 0 9.49 11.13a27.7 27.7 0 0 0-9.49 11.13c-4.6 9.49-4.6 21.38-4.6 32.87c0 24.27-1.21 38-26 38a6 6 0 0 0 0 12c16.88 0 27.81-5.6 33.4-17.13c4.6-9.49 4.6-21.38 4.6-32.87c0-24.27 1.21-38 26-38a6 6 0 0 0 0-12"})}),{__source:"ph:brackets-curly-light",__viewBox:"0 0 256 256",__group:"files-code",__consumerName:"braces",displayName:"UiBraces"});const u=`pods:
  - name: api
    team: core
    phase: Running
    restarts: 2
  - name: worker
    team: jobs
    phase: Failed
    restarts: 6
  - name: web
    team: core
    phase: Running
    restarts: 3
`,g=`let total = 0
for pod in pods {
  if pod.phase != "Running" {
    continue
  }
  total += pod.restarts
}
return total
`,w=`for pod in pods {
  if pod.phase == "Failed" {
    return pod.name
  }
}
return "all clear"
`,v=`let counts = {}
for pod in pods {
  let key = pod.team
  counts[key] = counts[?key].orValue(0) + 1
}
return counts.core
`,_=[{name:"Count restarts",source:g,input:u,detail:"Skip failed pods and total the restarts of running pods."},{name:"Find a failure",source:w,input:u,detail:"Return the first failed pod, or all clear if none failed."},{name:"Group by team",source:v,input:u,detail:"Build a map of pod counts and read the total for the core team."}],t=`pod:
  metadata:
    name: web-7d4f
    labels:
      app: web
      tier: frontend
  spec:
    containers:
      - name: web
        resources:
          limits:
            cpu: 500m
            memory: 1Gi
  status:
    phase: Running
replicas: 3
env: production
`,f={"cel-script":_,cel:[{name:"Field access and optionals",source:'pod.metadata.labels.app + "/" + pod.status.?phase.orValue("unknown")',input:t},{name:"Kubernetes helpers",source:`{
  "cpu": k8s.cpuAsMillicores(pod.spec.containers[0].resources.limits.cpu),
  "memory": k8s.memoryAsBytes(pod.spec.containers[0].resources.limits.memory),
}`,input:t},{name:"Macros and collections",source:"[1, 2, 3, 4].filter(e, e % 2 == 0).map(e, e * 10)",input:""},{name:"fold",source:'["a", "b", "c"].fold(e, acc, acc + e)',input:""},{name:"String literal forms",source:`[
  "plain",
  """triple "quoted" """,
  r"raw\\dstring",
  "unicode \\U0001F600",
]`,input:""},{name:"Strings and time",source:'"hello world".upperAscii() + " @ " + string(time.Now().getFullYear())',input:""}],gomplate:[{name:"Pipelines",source:"{{ .pod.metadata.name | strings.ToUpper }}",input:t},{name:"Control flow and variables",source:`{{- $name := .pod.metadata.name -}}
{{ if eq .env "production" }}PROD: {{ $name }}{{ else }}dev: {{ $name }}{{ end }}`,input:t},{name:"Collections",source:'{{ coll.Dict "app" .pod.metadata.labels.app "replicas" .replicas | toJSON }}',input:t},{name:"Comments and trim markers",source:`{{/* not rendered */}}
{{- range $i, $v := coll.Slice "a" "b" "c" }}
{{ $i }}={{ $v }}
{{- end }}`,input:""}],"yaml-gomplate":[{name:"Templated manifest",source:`apiVersion: apps/v1
kind: Deployment
metadata:
  name: "{{ .pod.metadata.labels.app }}-deployment"
  labels:
    app: {{ .pod.metadata.labels.app }}
spec:
  replicas: {{ .replicas }}
  template:
    spec:
      containers:
        - name: {{ .pod.metadata.labels.app }}
          image: "registry.example.com/{{ .pod.metadata.labels.app }}:latest"
`,input:t}],"json-gomplate":[{name:"Templated JSON",source:`{
  "app": "{{ .pod.metadata.labels.app }}",
  "replicas": {{ .replicas }},
  "env": "{{ .env }}"
}`,input:t}],jsonpath:[{name:"Field path",source:"$.pod.metadata.name",input:t},{name:"Recursive descent",source:"$..name",input:t},{name:"Filter",source:'$.pod.spec.containers[?(@.name == "web")]',input:t}],javascript:[{name:"Arithmetic",source:"replicas * 2",input:t},{name:"Object access",source:"pod.metadata.labels.app",input:t}]};function x(a){return f[a]??[]}function O(a){const[n]=x(a);return n??{name:"Empty",source:"",input:""}}export{C as U,k as a,U as b,B as c,N as d,S as e,x as f,O as g,m as h,_ as i,j as s,y as u};
