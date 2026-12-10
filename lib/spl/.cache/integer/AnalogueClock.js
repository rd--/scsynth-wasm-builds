/*  Requires: Date PolarCoordinates SmallKansas  */

_declareType_6(
  "AnalogueClock",
  false,
  "AnalogueClock",
  ["@Object", "@View", "@SmallKansan"],
  ["clockPane", "hourHand", "minuteHand", "secondHand"],
  null,
);
_declareMethodList_3(["AnalogueClock"], "AnalogueClock", [[
  ["createElements"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN2ZyA9ICdzdmcnLmNyZWF0ZVN2Z0VsZW1lbnQoCgkJCSgKCQkJCXZpZXdCb3g6ICcwIDAgMjAwIDIwMCcsCgkJCQlwcmVzZXJ2ZUFzcGVjdFJhdGlvOiAneE1pZFlNaWQgbWVldCcKCQkJKQoJCSk7CgkJbGV0IGdyb3VwID0gJ2cnLmNyZWF0ZVN2Z0VsZW1lbnQoCgkJCSgKCQkJCXRyYW5zZm9ybTogJ3RyYW5zbGF0ZSgxMDAsIDEwMCkgc2NhbGUoMSwgLTEpJwoJCQkpCgkJKTsKCQlzZWxmLmNsb2NrUGFuZSA6PSAnZGl2Jy5jcmVhdGVFbGVtZW50OwoJCXNlbGYuaG91ckhhbmQgOj0gJ2xpbmUnLmNyZWF0ZVN2Z0VsZW1lbnQoCgkJCSgKCQkJCXgxOiAnMCcsCgkJCQl5MTogJzAnLAoJCQkJeDI6ICcwJywKCQkJCXkyOiAnNTAnLAoJCQkJc3Ryb2tlOiAnY29ybmZsb3dlcmJsdWUnLAoJCQkJJ3N0cm9rZS13aWR0aCc6ICcyJwoJCQkpCgkJKTsKCQlzZWxmLm1pbnV0ZUhhbmQgOj0gJ2xpbmUnLmNyZWF0ZVN2Z0VsZW1lbnQoCgkJCSgKCQkJCXgxOiAnMCcsCgkJCQl5MTogJzAnLAoJCQkJeDI6ICcwJywKCQkJCXkyOiAnODAnLAoJCQkJc3Ryb2tlOiAnY29yYWwnLAoJCQkJJ3N0cm9rZS13aWR0aCc6ICcyJwoJCQkpCgkJKTsKCQlzZWxmLnNlY29uZEhhbmQgOj0gJ2xpbmUnLmNyZWF0ZVN2Z0VsZW1lbnQoCgkJCSgKCQkJCXgxOiAnMCcsCgkJCQl5MTogJzAnLAoJCQkJeDI6ICcwJywKCQkJCXkyOiAnODAnLAoJCQkJc3Ryb2tlOiAnZGFya3NlYWdyZWVuJwoJCQkpCgkJKTsKCQlncm91cC5hcHBlbmRDaGlsZHJlbigKCQkJWwoJCQkJJ2NpcmNsZScuY3JlYXRlU3ZnRWxlbWVudCgKCQkJCQkoCgkJCQkJCWN4OiAnMCcsCgkJCQkJCWN5OiAnMCcsCgkJCQkJCXI6ICc5MCcsCgkJCQkJCWZpbGw6ICdhcXVhbWFyaW5lJwoJCQkJCSkKCQkJCSksCgkJCQlzZWxmLmhvdXJIYW5kLAoJCQkJc2VsZi5taW51dGVIYW5kLAoJCQkJc2VsZi5zZWNvbmRIYW5kCgkJCV0KCQkpOwoJCWdyb3VwLmFwcGVuZENoaWxkcmVuKAoJCQlbMSAuLiAxMl0uY29sbGVjdCB7IDplYWNoIHwKCQkJCWxldCB0aGV0YSA9IGVhY2ggLSAzIC8gMTIgKiAyLnBpOwoJCQkJbGV0IHBvaW50ID0gUG9sYXJDb29yZGluYXRlcyhbODAsIHRoZXRhXSk7CgkJCQlsZXQgdGV4dCA9ICd0ZXh0Jy5jcmVhdGVTdmdFbGVtZW50KAoJCQkJCSgKCQkJCQkJeDogcG9pbnQueCwKCQkJCQkJeTogcG9pbnQueSwKCQkJCQkJJ2ZvbnQtc2l6ZSc6ICcxMXB0JywKCQkJCQkJJ3RleHQtYW5jaG9yJzogJ21pZGRsZScsCgkJCQkJCSdkb21pbmFudC1iYXNlbGluZSc6ICdtaWRkbGUnLAoJCQkJCQl0cmFuc2Zvcm06ICdzY2FsZSgxLCAtMSknCgkJCQkJKQoJCQkJKTsKCQkJCXRleHQudGV4dENvbnRlbnQgOj0gZWFjaC5wcmludFN0cmluZzsKCQkJCXRleHQKCQkJfQoJCSk7CgkJc3ZnLmFwcGVuZENoaWxkKGdyb3VwKTsKCQlzZWxmLmNsb2NrUGFuZS5hcHBlbmRDaGlsZChzdmcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _svg = _createSvgElement_2(
      "svg",
      _Record_1([["viewBox", "0 0 200 200"], [
        "preserveAspectRatio",
        "xMidYMid meet",
      ]]),
    );
    let _group = _createSvgElement_2(
      "g",
      _Record_1([["transform", "translate(100, 100) scale(1, -1)"]]),
    );
    _clockPaneMutateInPlace_2(_self, _createElement_1("div"));
    _hourHandMutateInPlace_2(
      _self,
      _createSvgElement_2(
        "line",
        _Record_1([["x1", "0"], ["y1", "0"], ["x2", "0"], ["y2", "50"], [
          "stroke",
          "cornflowerblue",
        ], ["stroke-width", "2"]]),
      ),
    );
    _minuteHandMutateInPlace_2(
      _self,
      _createSvgElement_2(
        "line",
        _Record_1([["x1", "0"], ["y1", "0"], ["x2", "0"], ["y2", "80"], [
          "stroke",
          "coral",
        ], ["stroke-width", "2"]]),
      ),
    );
    _secondHandMutateInPlace_2(
      _self,
      _createSvgElement_2(
        "line",
        _Record_1([["x1", "0"], ["y1", "0"], ["x2", "0"], ["y2", "80"], [
          "stroke",
          "darkseagreen",
        ]]),
      ),
    );
    _appendChildren_2(_group, [
      _createSvgElement_2(
        "circle",
        _Record_1([["cx", "0"], ["cy", "0"], ["r", "90"], [
          "fill",
          "aquamarine",
        ]]),
      ),
      _hourHand_1(_self),
      _minuteHand_1(_self),
      _secondHand_1(_self),
    ]);
    _appendChildren_2(
      _group,
      _collect_2(
        _listRange_2(1n, 12n),
        sl.annotateFunction(function (_each) {
          /* Statements */
          let _theta = _asterisk_2(
            _solidus_2(_hyphenMinus_2(_each, 3n), 12n),
            _pi_1(2n),
          );
          let _point = _PolarCoordinates_1([80n, _theta]);
          let _text = _createSvgElement_2(
            "text",
            _Record_1([
              ["x", _x_1(_point)],
              ["y", _y_1(_point)],
              ["font-size", "11pt"],
              ["text-anchor", "middle"],
              ["dominant-baseline", "middle"],
              ["transform", "scale(1, -1)"],
            ]),
          );
          _textContentMutateInPlace_2(_text, _printString_1(_each));
          return _text;
        }, ["each"]),
      ),
    );
    _appendChild_2(_svg, _group);
    return _appendChild_2(_clockPane_1(_self), _svg);
  }, ["self"]),
], [
  ["initializeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jcmVhdGVFbGVtZW50czsKCQlzZWxmLnRpY2s7CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _createElements_1(_self);
    _tick_1(_self);
    return _self;
  }, ["self"]),
], [
  ["moveHourHand"],
  ["self", "fractionalHour"],
  "eyA6c2VsZiA6ZnJhY3Rpb25hbEhvdXIgfAoJCWxldCB0aGV0YSA9IGZyYWN0aW9uYWxIb3VyIC0gMyAvIDEyICogMi5waTsKCQlzZWxmLmhvdXJIYW5kLnAyIDo9IFBvbGFyQ29vcmRpbmF0ZXMoWzU1LCB0aGV0YS5uZWdhdGVdKQoJfQ==",
  sl.annotateFunction(function (_self, _fractionalHour) {
    /* Statements */
    let _theta = _asterisk_2(
      _solidus_2(_hyphenMinus_2(_fractionalHour, 3n), 12n),
      _pi_1(2n),
    );
    return _p2MutateInPlace_2(
      _hourHand_1(_self),
      _PolarCoordinates_1([55n, _negate_1(_theta)]),
    );
  }, ["self", "fractionalHour"]),
], [
  ["moveMinuteHand"],
  ["self", "minute"],
  "eyA6c2VsZiA6bWludXRlIHwKCQlsZXQgdGhldGEgPSBtaW51dGUgLSAxNSAvIDYwICogMi5waTsKCQlzZWxmLm1pbnV0ZUhhbmQucDIgOj0gUG9sYXJDb29yZGluYXRlcyhbODAsIHRoZXRhLm5lZ2F0ZV0pCgl9",
  sl.annotateFunction(function (_self, _minute) {
    /* Statements */
    let _theta = _asterisk_2(
      _solidus_2(_hyphenMinus_2(_minute, 15n), 60n),
      _pi_1(2n),
    );
    return _p2MutateInPlace_2(
      _minuteHand_1(_self),
      _PolarCoordinates_1([80n, _negate_1(_theta)]),
    );
  }, ["self", "minute"]),
], [
  ["moveSecondHand"],
  ["self", "second"],
  "eyA6c2VsZiA6c2Vjb25kIHwKCQlsZXQgdGhldGEgPSBzZWNvbmQgLSAxNSAvIDYwICogMi5waTsKCQlzZWxmLnNlY29uZEhhbmQucDIgOj0gUG9sYXJDb29yZGluYXRlcyhbODUsIHRoZXRhLm5lZ2F0ZV0pCgl9",
  sl.annotateFunction(function (_self, _second) {
    /* Statements */
    let _theta = _asterisk_2(
      _solidus_2(_hyphenMinus_2(_second, 15n), 60n),
      _pi_1(2n),
    );
    return _p2MutateInPlace_2(
      _secondHand_1(_self),
      _PolarCoordinates_1([85n, _negate_1(_theta)]),
    );
  }, ["self", "second"]),
], [
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5hZGRGcmFtZVdpdGhBbmltYXRvcihzZWxmLCBldmVudCwgMSkgewoJCQlzZWxmLnRpY2sKCQl9Cgl9",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _addFrameWithAnimator_5(
      _smallKansas,
      _self,
      _event,
      1n,
      sl.annotateFunction(function () {
        /* Statements */
        return _tick_1(_self);
      }, []),
    );
  }, ["self", "smallKansas", "event"]),
], [
  ["outerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jbG9ja1BhbmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _clockPane_1(_self);
  }, ["self"]),
], [
  ["tick"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGRhdGVBbmRUaW1lID0gc3lzdGVtLm5vdy5EYXRlQW5kVGltZTsKCQlzZWxmLm1vdmVIb3VySGFuZChkYXRlQW5kVGltZS5ob3VyICsgKGRhdGVBbmRUaW1lLm1pbnV0ZSAvIDYwKSk7CgkJc2VsZi5tb3ZlTWludXRlSGFuZChkYXRlQW5kVGltZS5taW51dGUpOwoJCXNlbGYubW92ZVNlY29uZEhhbmQoZGF0ZUFuZFRpbWUud2hvbGVTZWNvbmQpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _dateAndTime = _DateAndTime_1(_now_1(_system));
    _moveHourHand_2(
      _self,
      _plusSign_2(
        _hour_1(_dateAndTime),
        _solidus_2(_minute_1(_dateAndTime), 60n),
      ),
    );
    _moveMinuteHand_2(_self, _minute_1(_dateAndTime));
    return _moveSecondHand_2(_self, _wholeSecond_1(_dateAndTime));
  }, ["self"]),
], [
  ["title"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0FuYWxvZ3VlIENsb2NrJwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return "Analogue Clock";
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "AnalogueClock", [[
  ["AnalogueClock"],
  [],
  "ewoJCW5ld0FuYWxvZ3VlQ2xvY2soKS5pbml0aWFsaXplIQoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeInPlace_1(_newAnalogueClock_0());
  }, []),
]]);
