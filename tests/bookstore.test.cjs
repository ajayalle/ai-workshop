// Run with: node --test tests/bookstore.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const {join}=require('node:path');
const sources=['catalog.js','notifications.js','script.js'].map(name=>readFileSync(join(__dirname,'..',name),'utf8'));

function setup(){
    const elements=new Map();
    const anchorEvents=[];
    const notifications=[];
    const category=makeElement();
    category.dataset={category:'fiction'};
    category.click=()=>category.handlers.click();
    function makeElement(){
        return {handlers:{},style:{},classList:{add(){},remove(){},toggle(){}},
            addEventListener(name,fn){this.handlers[name]=fn;},
            scrollIntoView(){this.scrolled=true;},
            remove(){this.removed=true;},focus(){},reset(){this.resetCalled=true;}};
    }
    const anchors=['#','#featured'].map(href=>({
        getAttribute:()=>href,
        addEventListener:(_,fn)=>anchorEvents.push(fn)
    }));
    const document={
        getElementById(id){if(!elements.has(id))elements.set(id,makeElement());return elements.get(id);},
        querySelectorAll(query){return query==='a[href^="#"]'?anchors:query==='.category-card'?[category]:[];},
        querySelector(){return makeElement();},
        addEventListener(){},
        createElement(tag){assert.notEqual(tag,'style');return makeElement();},
        body:{appendChild(node){notifications.push(node);}}
    };
    const alerts=[];
    const timers=[];
    const context=vm.createContext({document,window:{addEventListener(){}},alert:v=>alerts.push(v),setTimeout:fn=>timers.push(fn)});
    for(const source of sources) vm.runInContext(source,context);
    return {context,document,anchors,anchorEvents,alerts,notifications,timers,category};
}

test('exact fiction category excludes non-fiction',()=>{
    const {context}=setup();
    const found=context.searchBooks('  Fiction  ');
    assert.ok(found.length>0);
    assert.ok(found.every(book=>book.category==='fiction'));
    assert.equal(context.searchBooks('non-fiction').length,1);
    assert.equal(context.searchBooks('a').length,0);
});
test('search still matches titles and authors',()=>{
    const {context}=setup();
    assert.equal(context.searchBooks('atomic habits')[0].title,'Atomic Habits');
    assert.equal(context.searchBooks('matt haig')[0].author,'Matt Haig');
});
test('placeholder anchors do not throw and real anchors scroll',()=>{
    const t=setup();
    const event={preventDefault(){}};
    assert.doesNotThrow(()=>t.anchorEvents[0].call(t.anchors[0],event));
    t.anchorEvents[1].call(t.anchors[1],event);
    assert.equal(t.document.getElementById('featured').scrolled,true);
});
test('notifications do not inject style tags',()=>{
    const t=setup();
    t.context.showNotification('One');
    t.context.showNotification('Two');
    assert.equal(t.notifications.length,2);
    while(t.timers.length)t.timers.shift()();
    assert.ok(t.notifications.every(node=>node.removed));
});
test('cart totals and removal remain functional',()=>{
    const t=setup();
    t.context.addToCart(1);
    t.context.addToCart(1);
    assert.equal(t.context.calculateTotal().toFixed(2),'49.98');
    t.context.removeFromCart(1);
    assert.equal(t.context.calculateTotal(),0);
});
test('newsletter explicitly discloses demo status',()=>{
    const t=setup();
    t.context.setupEventListeners();
    const form=t.document.getElementById('newsletter-form');
    form.handlers.submit({preventDefault(){},target:form});
    assert.match(t.alerts[0],/not been submitted or subscribed/);
    assert.equal(form.resetCalled,true);
});

test('category cards support Enter and Space',()=>{
    const t=setup();
    t.context.setupEventListeners();
    for(const key of ['Enter',' ']){
        let prevented=false;
        t.category.handlers.keydown({key,preventDefault(){prevented=true;}});
        assert.equal(prevented,true);
        assert.ok(t.document.getElementById('featured-books').innerHTML.includes('The Midnight Library'));
        assert.ok(!t.document.getElementById('featured-books').innerHTML.includes('Atomic Habits'));
    }
});
