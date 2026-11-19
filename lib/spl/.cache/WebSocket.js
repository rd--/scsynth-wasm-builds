/*  Requires: EventTarget Url  */

sl.addType(
  true,
  "WebSocket",
  "WebSocket",
  ["@Object", "@EventTarget"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "WebSocket",
);

sl.copyTraitMethodsToType(
  "@EventTarget",
  "WebSocket",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "binaryType",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.binaryType;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.binaryType;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "binaryType",
  ["self", "value"],
  sl.annotateFunction(function (_self, _value) {
    /* Primitive */
    _self.binaryType = _value;
    return _self;
  }, ["self", "value"]),
  "{ :self :value |\n\t\t<primitive:\n\t\t_self.binaryType = _value;\n\t\treturn _self;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "bufferedAmount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.bufferedAmount;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.bufferedAmount;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "close",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.close();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.close();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "close",
  ["self", "code", "reason"],
  sl.annotateFunction(function (_self, _code, _reason) {
    /* Primitive */
    return _self.close(sl.toFloat(_code), _reason);
  }, ["self", "code", "reason"]),
  "{ :self :code :reason |\n\t\t<primitive:\n\t\treturn _self.close(sl.toFloat(_code), _reason);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "extensions",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.extensions;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.extensions;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "onClose",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    _self.onclose = _aBlock_1;
    return _self;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\t_self.onclose = _aBlock_1;\n\t\treturn _self;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "onMessage",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    _self.onmessage = _aBlock_1;
    return _self;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\t_self.onmessage = _aBlock_1;\n\t\treturn _self;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "onOpen",
  ["self", "aBlock"],
  sl.annotateFunction(function (_self, _aBlock) {
    /* Statements */
    return _uncheckedOnOpen_2(
      _self,
      sl.annotateFunction(function (_event) {
        /* Statements */
        return _cull_2(_aBlock, _event);
      }, ["event"]),
    );
  }, ["self", "aBlock"]),
  "{ :self :aBlock |\n\t\tself.uncheckedOnOpen { :event |\n\t\t\taBlock.cull(event)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "protocol",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.protocol;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.protocol;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "readyState",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.readyState;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.readyState;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "send",
  ["self", "data"],
  sl.annotateFunction(function (_self, _data) {
    /* Primitive */
    return _self.send(_data);
  }, ["self", "data"]),
  "{ :self :data |\n\t\t<primitive:\n\t\treturn _self.send(_data);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "uncheckedOnOpen",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    _self.onopen = _aBlock_1;
    return _self;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\t_self.onopen = _aBlock_1;\n\t\treturn _self;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "WebSocket",
  "WebSocket",
  "url",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.url;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.url;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "WebSocket",
  "WebSocket",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new WebSocket(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new WebSocket(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "URL",
  "WebSocket",
  "WebSocket",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new WebSocket(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new WebSocket(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "WebSocket",
  "WebSocket",
  ["self", "protocols"],
  sl.annotateFunction(function (_self, _protocols) {
    /* Primitive */
    return new WebSocket(_self, _protocols);
  }, ["self", "protocols"]),
  "{ :self :protocols |\n\t\t<primitive:\n\t\treturn new WebSocket(_self, _protocols);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "URL",
  "WebSocket",
  "WebSocket",
  ["self", "protocols"],
  sl.annotateFunction(function (_self, _protocols) {
    /* Primitive */
    return new WebSocket(_self, _protocols);
  }, ["self", "protocols"]),
  "{ :self :protocols |\n\t\t<primitive:\n\t\treturn new WebSocket(_self, _protocols);\n\t\t>\n\t}",
);
