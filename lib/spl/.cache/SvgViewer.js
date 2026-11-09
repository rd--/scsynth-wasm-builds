sl.addType(
  false,
  "SvgViewer",
  "SvgViewer",
  ["@Object", "@View"],
  ["svgPane", "title", "svg"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "SvgViewer",
);

sl.copyTraitMethodsToType(
  "@View",
  "SvgViewer",
);

sl.addMethodToExistingType(
  "SvgViewer",
  "SvgViewer",
  "createElements",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _svgPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "svgPane"]])),
    );
    return _appendChild_2(_svgPane_1(_self), _svg_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.svgPane := 'div'.createElement(\n\t\t\t(\n\t\t\t\tclass: 'svgPane'\n\t\t\t)\n\t\t);\n\t\tself.svgPane.appendChild(self.svg)\n\t}",
);

sl.addMethodToExistingType(
  "SvgViewer",
  "SvgViewer",
  "initializeInPlace",
  ["self", "title", "svg"],
  sl.annotateFunction(function (_self, _title, _svg) {
    /* Statements */
    _titleMutateInPlace_2(_self, _title);
    _svgMutateInPlace_2(_self, _svg);
    _createElements_1(_self);
    return _self;
  }, ["self", "title", "svg"]),
  "{ :self :title :svg |\n\t\tself.title := title;\n\t\tself.svg := svg;\n\t\tself.createElements;\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "SvgViewer",
  "SvgViewer",
  "outerElement",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _svgPane_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.svgPane\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "SvgViewer",
  "SvgViewer",
  ["self", "svg"],
  sl.annotateFunction(function (_self, _svg) {
    /* Statements */
    return _initializeInPlace_3(_newSvgViewer_0(), _self, _svg);
  }, ["self", "svg"]),
  "{ :self :svg |\n\t\tnewSvgViewer().initialize!(self, svg)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "SvgViewer",
  "SvgViewer",
  ["self", "title", "svg", "where"],
  sl.annotateFunction(function (_self, _title, _svg, _where) {
    /* Statements */
    return _addFrame_3(
      _self,
      _SvgViewer_2(_title, _svg),
      _ifNil_2(_where, _where_1(_self)),
    );
  }, ["self", "title", "svg", "where"]),
  "{ :self :title :svg :where |\n\t\tself.addFrame(\n\t\t\tSvgViewer(title, svg),\n\t\t\twhere.ifNil(self.where)\n\t\t)\n\t}",
);
