/*  Requires: DocumentObjectModel EventTarget Graph  */

_declareMethodList_3(["@Document"], "NavigatorSvg", [[
  ["createSvgElement"],
  ["self", "tagName"],
  "eyA6c2VsZiA6dGFnTmFtZSB8CgkJc2VsZi5jcmVhdGVFbGVtZW50TlMoJ2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJywgdGFnTmFtZSkKCX0=",
  sl.annotateFunction(function (_self, _tagName) {
    /* Statements */
    return _createElementNS_3(_self, "http://www.w3.org/2000/svg", _tagName);
  }, ["self", "tagName"]),
], [
  ["createSvgElement"],
  ["self", "tagName", "attributeDictionary"],
  "eyA6c2VsZiA6dGFnTmFtZSA6YXR0cmlidXRlRGljdGlvbmFyeSB8CgkJbGV0IGVsZW1lbnQgPSBzZWxmLmNyZWF0ZVN2Z0VsZW1lbnQodGFnTmFtZSk7CgkJZWxlbWVudC5zZXRBdHRyaWJ1dGVzTlMobmlsLCBhdHRyaWJ1dGVEaWN0aW9uYXJ5KTsKCQllbGVtZW50Cgl9",
  sl.annotateFunction(function (_self, _tagName, _attributeDictionary) {
    /* Statements */
    let _element = _createSvgElement_2(_self, _tagName);
    _setAttributesNS_3(_element, null, _attributeDictionary);
    return _element;
  }, ["self", "tagName", "attributeDictionary"]),
]]);
_declareMethodList_3(["String"], "NavigatorSvg", [[
  ["createSvgElement"],
  ["self", "attributeDictionary"],
  "eyA6c2VsZiA6YXR0cmlidXRlRGljdGlvbmFyeSB8CgkJc3lzdGVtLndpbmRvdy5kb2N1bWVudC5jcmVhdGVTdmdFbGVtZW50KHNlbGYsIGF0dHJpYnV0ZURpY3Rpb25hcnkpCgl9",
  sl.annotateFunction(function (_self, _attributeDictionary) {
    /* Statements */
    return _createSvgElement_3(
      _document_1(_window_1(_system)),
      _self,
      _attributeDictionary,
    );
  }, ["self", "attributeDictionary"]),
], [
  ["parseSvg"],
  ["self"],
  "eyA6c2VsZiB8CgkJRE9NUGFyc2VyKCkucGFyc2VGcm9tU3RyaW5nKHNlbGYsICdpbWFnZS9zdmcreG1sJykuZG9jdW1lbnRFbGVtZW50Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _documentElement_1(
      _parseFromString_3(_DOMParser_0(), _self, "image/svg+xml"),
    );
  }, ["self"]),
]]);
_declareTrait_2("@SVGElement", "NavigatorSvg");
_declareMethodList_3(["@SVGElement"], "NavigatorSvg", [[
  ["transform"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRyYW5zZm9ybTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.transform;
  }, ["self"]),
], [
  ["transformMutateInPlace"],
  ["self", "transformList"],
  "eyA6c2VsZiA6dHJhbnNmb3JtTGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRyYW5zZm9ybSA9IF90cmFuc2Zvcm1MaXN0Oz4KCX0=",
  sl.annotateFunction(function (_self, _transformList) {
    /* Primitive */
    return _self.transform = _transformList;
  }, ["self", "transformList"]),
]]);
_declareTrait_2("@SVGGeometryElement", "NavigatorSvg");
_declareMethodList_3(["@SVGGeometryElement"], "NavigatorSvg", []);
_declareTrait_2("@SVGGraphicsElement", "NavigatorSvg");
_declareMethodList_3(["@SVGGraphicsElement"], "NavigatorSvg", []);
_declareTrait_2("@SVGTextContentElement", "NavigatorSvg");
_declareMethodList_3(["@SVGTextContentElement"], "NavigatorSvg", []);
_declareTrait_2("@SVGTextPositioningElement", "NavigatorSvg");
_declareMethodList_3(["@SVGTextPositioningElement"], "NavigatorSvg", []);
_declareType_6(
  "SVGCircleElement",
  true,
  "NavigatorSvg",
  [
    "@Object",
    "@EventTarget",
    "@Node",
    "@Element",
    "@SVGElement",
    "@SVGGraphicsElement",
    "@SVGGeometryElement",
  ],
  [],
  null,
);
_declareMethodList_3(["SVGCircleElement"], "NavigatorSvg", []);
_declareType_6(
  "SVGGElement",
  true,
  "NavigatorSvg",
  [
    "@Object",
    "@EventTarget",
    "@Node",
    "@Element",
    "@SVGElement",
    "@SVGGraphicsElement",
  ],
  [],
  null,
);
_declareMethodList_3(["SVGGElement"], "NavigatorSvg", []);
_declareType_6(
  "SVGLineElement",
  true,
  "NavigatorSvg",
  [
    "@Object",
    "@EventTarget",
    "@Node",
    "@Element",
    "@SVGElement",
    "@SVGGraphicsElement",
    "@SVGGeometryElement",
  ],
  [],
  null,
);
_declareMethodList_3(["SVGLineElement"], "NavigatorSvg", [[
  ["p2MutateInPlace"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlzZWxmLnNldEF0dHJpYnV0ZSgneDInLCBhUG9pbnQueCk7CgkJc2VsZi5zZXRBdHRyaWJ1dGUoJ3kyJywgYVBvaW50LnkpCgl9",
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    _setAttribute_3(_self, "x2", _x_1(_aPoint));
    return _setAttribute_3(_self, "y2", _y_1(_aPoint));
  }, ["self", "aPoint"]),
]]);
_declareType_6(
  "SVGPathElement",
  true,
  "NavigatorSvg",
  [
    "@Object",
    "@EventTarget",
    "@Node",
    "@Element",
    "@SVGElement",
    "@SVGGraphicsElement",
    "@SVGGeometryElement",
  ],
  [],
  null,
);
_declareMethodList_3(["SVGPathElement"], "NavigatorSvg", []);
_declareType_6("SVGPointList", true, "NavigatorSvg", ["@Object"], [], null);
_declareMethodList_3(["SVGPointList"], "NavigatorSvg", [[
  ["clear"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNsZWFyKCk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.clear();
  }, ["self"]),
], [
  ["getItem"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5nZXRJdGVtKF9pbmRleCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self.getItem(_index);
  }, ["self", "index"]),
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxlbmd0aDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.length;
  }, ["self"]),
], [
  ["numberOfItems"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm51bWJlck9mSXRlbXM7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.numberOfItems;
  }, ["self"]),
]]);
_declareType_6(
  "SVGPolygonElement",
  true,
  "NavigatorSvg",
  [
    "@Object",
    "@EventTarget",
    "@Node",
    "@Element",
    "@SVGElement",
    "@SVGGraphicsElement",
    "@SVGGeometryElement",
  ],
  [],
  null,
);
_declareMethodList_3(["SVGPolygonElement"], "NavigatorSvg", [[
  ["points"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnBvaW50czs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.points;
  }, ["self"]),
]]);
_declareType_6(
  "SVGPolylineElement",
  true,
  "NavigatorSvg",
  [
    "@Object",
    "@EventTarget",
    "@Node",
    "@Element",
    "@SVGElement",
    "@SVGGraphicsElement",
    "@SVGGeometryElement",
  ],
  [],
  null,
);
_declareMethodList_3(["SVGPolylineElement"], "NavigatorSvg", []);
_declareType_6(
  "SVGRectElement",
  true,
  "NavigatorSvg",
  [
    "@Object",
    "@EventTarget",
    "@Node",
    "@Element",
    "@SVGElement",
    "@SVGGraphicsElement",
    "@SVGGeometryElement",
  ],
  [],
  null,
);
_declareMethodList_3(["SVGRectElement"], "NavigatorSvg", []);
_declareType_6(
  "SVGSVGElement",
  true,
  "NavigatorSvg",
  [
    "@Object",
    "@EventTarget",
    "@Node",
    "@Element",
    "@SVGElement",
    "@SVGGraphicsElement",
  ],
  [],
  null,
);
_declareMethodList_3(["SVGSVGElement"], "NavigatorSvg", [[
  ["createSVGMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNyZWF0ZVNWR01hdHJpeCgpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.createSVGMatrix();
  }, ["self"]),
], [
  ["createSVGRect"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNyZWF0ZVNWR1JlY3QoKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.createSVGRect();
  }, ["self"]),
], [
  ["createSVGTransform"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNyZWF0ZVNWR1RyYW5zZm9ybSgpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.createSVGTransform();
  }, ["self"]),
], [
  ["createSVGTransformFromMatrix"],
  ["self", "aMatrix"],
  "eyA6c2VsZiA6YU1hdHJpeCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNyZWF0ZVNWR1RyYW5zZm9ybUZyb21NYXRyaXgoX2FNYXRyaXgpOz4KCX0=",
  sl.annotateFunction(function (_self, _aMatrix) {
    /* Primitive */
    return _self.createSVGTransformFromMatrix(_aMatrix);
  }, ["self", "aMatrix"]),
]]);
_declareType_6(
  "SVGTextElement",
  true,
  "NavigatorSvg",
  [
    "@Object",
    "@EventTarget",
    "@Node",
    "@Element",
    "@SVGElement",
    "@SVGGraphicsElement",
    "@SVGTextContentElement",
    "@SVGTextPositioningElement",
  ],
  [],
  null,
);
_declareMethodList_3(["SVGTextElement"], "NavigatorSvg", []);
_declareType_6(
  "SVGTextPathElement",
  true,
  "NavigatorSvg",
  [
    "@Object",
    "@EventTarget",
    "@Node",
    "@Element",
    "@SVGElement",
    "@SVGGraphicsElement",
    "@SVGTextContentElement",
  ],
  [],
  null,
);
_declareMethodList_3(["SVGTextPathElement"], "NavigatorSvg", []);
_declareType_6(
  "SVGTitleElement",
  true,
  "NavigatorSvg",
  ["@Object", "@EventTarget", "@Node", "@Element", "@SVGElement"],
  [],
  null,
);
_declareMethodList_3(["SVGTitleElement"], "NavigatorSvg", []);
_declareType_6("SVGTransform", true, "NavigatorSvg", ["@Object"], [], null);
_declareMethodList_3(["SVGTransform"], "NavigatorSvg", [[
  ["setMatrix"],
  ["self", "aMatric"],
  "eyA6c2VsZiA6YU1hdHJpYyB8CgkJPHByaW1pdGl2ZTogX3NlbGYuc2V0TWF0cml4KF9hTWF0cml4KTs+Cgl9",
  sl.annotateFunction(function (_self, _aMatric) {
    /* Primitive */
    _self.setMatrix(_aMatrix);
  }, ["self", "aMatric"]),
], [
  ["setRotate"],
  ["self", "angle", "x", "y"],
  "eyA6c2VsZiA6YW5nbGUgOnggOnkgfAoJCTxwcmltaXRpdmU6IF9zZWxmLnNldE1hdHJpeChfYW5nbGUsIF94LCBfeSk7PgoJfQ==",
  sl.annotateFunction(function (_self, _angle, _x, _y) {
    /* Primitive */
    _self.setMatrix(_angle, _x, _y);
  }, ["self", "angle", "x", "y"]),
], [
  ["setScale"],
  ["self", "x", "y"],
  "eyA6c2VsZiA6eCA6eSB8CgkJPHByaW1pdGl2ZTogX3NlbGYuc2V0U2NhbGUoX3gsIF95KTs+Cgl9",
  sl.annotateFunction(function (_self, _x, _y) {
    /* Primitive */
    _self.setScale(_x, _y);
  }, ["self", "x", "y"]),
], [
  ["setTranslate"],
  ["self", "x", "y"],
  "eyA6c2VsZiA6eCA6eSB8CgkJPHByaW1pdGl2ZTogX3NlbGYuc2V0VHJhbnNsYXRlKF94LCBfeSk7PgoJfQ==",
  sl.annotateFunction(function (_self, _x, _y) {
    /* Primitive */
    _self.setTranslate(_x, _y);
  }, ["self", "x", "y"]),
]]);
_declareType_6("SVGTransformList", true, "NavigatorSvg", ["@Object"], [], null);
_declareMethodList_3(["SVGTransformList"], "NavigatorSvg", [[
  ["appendItem"],
  ["self", "aTransform"],
  "eyA6c2VsZiA6YVRyYW5zZm9ybSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmFwcGVuZEl0ZW0oX2FUcmFuc2Zvcm0pOz4KCX0=",
  sl.annotateFunction(function (_self, _aTransform) {
    /* Primitive */
    return _self.appendItem(_aTransform);
  }, ["self", "aTransform"]),
], [
  ["getItem"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5nZXRJdGVtKF9pbmRleCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self.getItem(_index);
  }, ["self", "index"]),
]]);
_declareMethodList_3(["Graph"], "NavigatorSvg", [[
  ["asSvgElement"],
  ["self", "scale", "projection/1"],
  "eyA6c2VsZiA6c2NhbGUgOnByb2plY3Rpb24vMSB8CgkJbGV0IGxpbmVXaWR0aCA9IDAuMjU7CgkJbGV0IHBvaW50cyA9IChzZWxmLnZlcnRleENvb3JkaW5hdGVzICogc2NhbGUpLmNvbGxlY3QocHJvamVjdGlvbi8xKTsKCQlsZXQgYmJveCA9IHBvaW50cy5jb21wdXRlQm91bmRpbmdCb3hSZWN0YW5nbGU7CgkJbGV0IGRvdHMgPSBwb2ludHMuY29sbGVjdCB7IDplYWNoIHwKCQkJbGV0IFt4LCB5XSA9IGVhY2g7CgkJCSdjaXJjbGUnLmNyZWF0ZVN2Z0VsZW1lbnQoCgkJCQkoCgkJCQkJY3g6IHgsCgkJCQkJY3k6IHksCgkJCQkJcjogbGluZVdpZHRoICogMiwKCQkJCQlmaWxsOiAnYmxhY2snCgkJCQkpCgkJCSkKCQl9OwoJCWxldCBsaW5lcyA9IHNlbGYuZWRnZUxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJbGV0IFtpLCBqXSA9IGVhY2g7CgkJCWxldCBbeDEsIHkxXSA9IHBvaW50c1tpXTsKCQkJbGV0IFt4MiwgeTJdID0gcG9pbnRzW2pdOwoJCQknbGluZScuY3JlYXRlU3ZnRWxlbWVudCgKCQkJCSgKCQkJCQl4MTogeDEsCgkJCQkJeTE6IHkxLAoJCQkJCXgyOiB4MiwKCQkJCQl5MjogeTIsCgkJCQkJc3Ryb2tlOiAnYmxhY2snLAoJCQkJCSdzdHJva2Utd2lkdGgnOiBsaW5lV2lkdGgKCQkJCSkKCQkJKQoJCX07CgkJbGV0IHN2ZyA9ICdzdmcnLmNyZWF0ZVN2Z0VsZW1lbnQoCgkJCSgKCQkJCXdpZHRoOiBiYm94LndpZHRoLAoJCQkJaGVpZ2h0OiBiYm94LmhlaWdodCwKCQkJCXZpZXdCb3g6IGJib3guYXNTdmdWaWV3Qm94KAoJCQkJCSgKCQkJCQkJbWFyZ2luOiA1LAoJCQkJCQlwcmVjaXNpb246IDEKCQkJCQkpCgkJCQkpLAoJCQkJcHJlc2VydmVBc3BlY3RSYXRpbzogJ3hNaWRZTWlkIG1lZXQnIC8qIERlZmF1bHQgdmFsdWUgKi8KCQkJKQoJCSk7CgkJbGV0IGdyb3VwID0gJ2cnLmNyZWF0ZVN2Z0VsZW1lbnQoCgkJCSgKCQkJCXRyYW5zZm9ybTogWwoJCQkJCSd0cmFuc2xhdGUoMCwgJSknLmZvcm1hdCgKCQkJCQkJWwoJCQkJCQkJYmJveC5oZWlnaHQgKyAoMiAqIGJib3gubG93ZXJMZWZ0WzJdKQoJCQkJCQldCgkJCQkJKSwKCQkJCQknc2NhbGUoMSwgLTEpJwoJCQkJXS51bndvcmRzCgkJCSkKCQkpOwoJCWdyb3VwLmFwcGVuZENoaWxkcmVuKGRvdHMpOwoJCWdyb3VwLmFwcGVuZENoaWxkcmVuKGxpbmVzKTsKCQlzdmcuYXBwZW5kQ2hpbGQoZ3JvdXApOwoJCXN2ZwoJfQ==",
  sl.annotateFunction(function (_self, _scale, _projection_1) {
    sl.splArityCheck(
      _projection_1,
      1,
      "Function definition: _self, _scale, _projection_1",
    ); /* Statements */
    let _lineWidth = 0.25;
    let _points = _collect_2(
      _asterisk_2(_vertexCoordinates_1(_self), _scale),
      _projection_1,
    );
    let _bbox = _computeBoundingBoxRectangle_1(_points);
    let _dots = _collect_2(
      _points,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _x = _at_2(__SplVar1, 1n);
        let _y = _at_2(__SplVar1, 2n);
        return _createSvgElement_2(
          "circle",
          _Record_1([
            ["cx", _x],
            ["cy", _y],
            ["r", _asterisk_2(_lineWidth, 2n)],
            ["fill", "black"],
          ]),
        );
      }, ["each"]),
    );
    let _lines = _collect_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_each, 2n);
        let _i = _at_2(__SplVar2, 1n);
        let _j = _at_2(__SplVar2, 2n);
        let __SplVar3 = _assertIsOfSize_2(_at_2(_points, _i), 2n);
        let _x1 = _at_2(__SplVar3, 1n);
        let _y1 = _at_2(__SplVar3, 2n);
        let __SplVar4 = _assertIsOfSize_2(_at_2(_points, _j), 2n);
        let _x2 = _at_2(__SplVar4, 1n);
        let _y2 = _at_2(__SplVar4, 2n);
        return _createSvgElement_2(
          "line",
          _Record_1([["x1", _x1], ["y1", _y1], ["x2", _x2], ["y2", _y2], [
            "stroke",
            "black",
          ], ["stroke-width", _lineWidth]]),
        );
      }, ["each"]),
    );
    let _svg = _createSvgElement_2(
      "svg",
      _Record_1([["width", _width_1(_bbox)], ["height", _height_1(_bbox)], [
        "viewBox",
        _asSvgViewBox_2(_bbox, _Record_1([["margin", 5n], ["precision", 1n]])),
      ], ["preserveAspectRatio", "xMidYMid meet"]]),
    );
    let _group = _createSvgElement_2(
      "g",
      _Record_1([[
        "transform",
        _unwords_1([
          _format_2("translate(0, %)", [
            _plusSign_2(
              _height_1(_bbox),
              _asterisk_2(2n, _at_2(_lowerLeft_1(_bbox), 2n)),
            ),
          ]),
          "scale(1, -1)",
        ]),
      ]]),
    );
    _appendChildren_2(_group, _dots);
    _appendChildren_2(_group, _lines);
    _appendChild_2(_svg, _group);
    return _svg;
  }, ["self", "scale", "projection/1"]),
]]);
