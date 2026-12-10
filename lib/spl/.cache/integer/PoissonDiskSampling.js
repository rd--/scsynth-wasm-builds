_declareMethodList_3(["@RandomNumberGenerator"], "PoissonDiskSampling", [[
  ["poissonDiskSampling"],
  ["self", "shape", "radius", "tries"],
  "eyA6c2VsZiA6c2hhcGUgRmxvYXRWZWN0b3IgOnJhZGl1cyBGbG9hdCA6dHJpZXMgU21hbGxJbnRlZ2VyIHwKCQl1bmNoZWNrZWRQb2lzc29uRGlza1NhbXBsaW5nKHNlbGYsIHNoYXBlLCByYWRpdXMsIHRyaWVzKQoJfQ==",
  sl.annotateFunction(function (_self, _shape, _radius, _tries) {
    /* Statements */
    _shape = _FloatVector_1(_shape);
    _radius = _Float_1(_radius);
    _tries = _SmallInteger_1(_tries);
    return _uncheckedPoissonDiskSampling_4(_self, _shape, _radius, _tries);
  }, ["self", "shape", "radius", "tries"]),
], [
  ["uncheckedPoissonDiskSampling"],
  ["self", "shape", "radius", "tries"],
  "eyA6c2VsZiA6c2hhcGUgOnJhZGl1cyA6dHJpZXMgfAoJCTxwcmltaXRpdmU6CgkJLyogaHR0cHM6Ly9naXRodWIuY29tL2tjaGFwZWxpZXIvZmFzdC0yZC1wb2lzc29uLWRpc2stc2FtcGxpbmcvICovCgkJbGV0IHNoYXBlID0gX3NoYXBlOwoJCWxldCByYWRpdXMgPSBfcmFkaXVzOwoJCWxldCB0cmllcyA9IF90cmllczsKCQlsZXQgcm5nID0gZnVuY3Rpb24oKSB7CgkJCXJldHVybiBfbmV4dFJhbmRvbUZsb2F0XzEoX3NlbGYpOwoJCX07CgkJbGV0IHBpRGl2MyA9IE1hdGguUEkgLyAzOwoJCWxldCBuZWlnaGJvdXJob29kID0gWwoJCQlbIDAsIDAgXSwgICBbIDAsIC0xIF0sICBbIC0xLCAwIF0sCgkJCVsgMSwgMCBdLCAgIFsgMCwgMSBdLCAgIFsgLTEsIC0xIF0sCgkJCVsgMSwgLTEgXSwgIFsgLTEsIDEgXSwgIFsgMSwgMSBdLAoJCQlbIDAsIC0yIF0sICBbIC0yLCAwIF0sICBbIDIsIDAgXSwKCQkJWyAwLCAyIF0sICAgWyAtMSwgLTIgXSwgWyAxLCAtMiBdLAoJCQlbIC0yLCAtMSBdLCBbIDIsIC0xIF0sICBbIC0yLCAxIF0sCgkJCVsgMiwgMSBdLCAgIFsgLTEsIDIgXSwgIFsgMSwgMiBdCgkJXTsKCQlsZXQgbmVpZ2hib3VyaG9vZExlbmd0aCA9IG5laWdoYm91cmhvb2QubGVuZ3RoOwoJCWxldCB3aWR0aCA9IHNoYXBlWzBdOwoJCWxldCBoZWlnaHQgPSBzaGFwZVsxXTsKCQlsZXQgbWF4VHJpZXMgPSBNYXRoLm1heCgzLCBNYXRoLmNlaWwodHJpZXMpKTsKCQlsZXQgZmxvYXRQcmVjaXNpb25NaXRpZ2F0aW9uID0gTWF0aC5tYXgoMSwgTWF0aC5tYXgod2lkdGgsIGhlaWdodCkgLyA2NCB8IDApOwoJCWxldCBlcHNpbG9uUmFkaXVzID0gMWUtMTQgKiBmbG9hdFByZWNpc2lvbk1pdGlnYXRpb247CgkJbGV0IGVwc2lsb25BbmdsZSA9IDJlLTE0OwoJCWxldCBzcXVhcmVSYWRpdXMgPSByYWRpdXMgKiByYWRpdXM7CgkJbGV0IHJhZGl1c1BsdXNFcHNpbG9uID0gcmFkaXVzICsgZXBzaWxvblJhZGl1czsKCQlsZXQgY2VsbFNpemUgPSByYWRpdXMgKiBNYXRoLlNRUlQxXzI7CgkJbGV0IGFuZ2xlSW5jcmVtZW50ID0gTWF0aC5QSSAqIDIgLyBtYXhUcmllczsKCQlsZXQgYW5nbGVJbmNyZW1lbnRPblN1Y2Nlc3MgPSBwaURpdjMgKyBlcHNpbG9uQW5nbGU7CgkJbGV0IHRyaWVzSW5jcmVtZW50T25TdWNjZXNzID0gTWF0aC5jZWlsKGFuZ2xlSW5jcmVtZW50T25TdWNjZXNzIC8gYW5nbGVJbmNyZW1lbnQpOwoJCWxldCBwcm9jZXNzTGlzdCA9IFtdOwoJCWxldCBzYW1wbGVQb2ludHMgPSBbXTsKCQlsZXQgZ3JpZFNoYXBlID0gWwoJCQlNYXRoLmNlaWwod2lkdGggLyBjZWxsU2l6ZSksCgkJCU1hdGguY2VpbChoZWlnaHQgLyBjZWxsU2l6ZSkKCQldOwoJCWxldCBzdHJpZGVYID0gZ3JpZFNoYXBlWzFdOwoJCWxldCBncmlkID0gbmV3IFVpbnQzMkFycmF5KGdyaWRTaGFwZVswXSAqIGdyaWRTaGFwZVsxXSk7CgkJbGV0IGFkZFJhbmRvbVBvaW50ID0gZnVuY3Rpb24gKCkgewoJCQlyZXR1cm4gZGlyZWN0QWRkUG9pbnQoWwoJCQkJcm5nKCkgKiB3aWR0aCwKCQkJCXJuZygpICogaGVpZ2h0LAoJCQkJcm5nKCkgKiBNYXRoLlBJICogMiwKCQkJCTAKCQkJXSk7CgkJfTsKCQlsZXQgZGlyZWN0QWRkUG9pbnQgPSBmdW5jdGlvbiAocG9pbnQpIHsKCQkJbGV0IGNvb3Jkc09ubHkgPSBbcG9pbnRbMF0sIHBvaW50WzFdXTsKCQkJcHJvY2Vzc0xpc3QucHVzaChwb2ludCk7CgkJCXNhbXBsZVBvaW50cy5wdXNoKGNvb3Jkc09ubHkpOwoJCQlsZXQgaW50ZXJuYWxBcnJheUluZGV4ID0gKChwb2ludFswXSAvIGNlbGxTaXplKSB8IDApICogc3RyaWRlWCArICgocG9pbnRbMV0gLyBjZWxsU2l6ZSkgfCAwKTsKCQkJZ3JpZFtpbnRlcm5hbEFycmF5SW5kZXhdID0gc2FtcGxlUG9pbnRzLmxlbmd0aDsKCQkJcmV0dXJuIGNvb3Jkc09ubHk7CgkJfTsKCQlsZXQgaW5OZWlnaGJvdXJob29kID0gZnVuY3Rpb24gKHBvaW50KSB7CgkJCWxldCBib3VuZFggPSBncmlkU2hhcGVbMF07CgkJCWxldCBib3VuZFkgPSBncmlkU2hhcGVbMV07CgkJCWxldCBjZWxsWCA9IHBvaW50WzBdIC8gY2VsbFNpemUgfCAwOwoJCQlsZXQgY2VsbFkgPSBwb2ludFsxXSAvIGNlbGxTaXplIHwgMDsKCQkJZm9yIChsZXQgbmVpZ2hib3VySW5kZXggPSAwOyBuZWlnaGJvdXJJbmRleCA8IG5laWdoYm91cmhvb2RMZW5ndGg7IG5laWdoYm91ckluZGV4KyspIHsKCQkJCWxldCBjdXJyZW50RGltZW5zaW9uWCA9IGNlbGxYICsgbmVpZ2hib3VyaG9vZFtuZWlnaGJvdXJJbmRleF1bMF07CgkJCQlsZXQgY3VycmVudERpbWVuc2lvblkgPSBjZWxsWSArIG5laWdoYm91cmhvb2RbbmVpZ2hib3VySW5kZXhdWzFdOwoJCQkJbGV0IGludGVybmFsQXJyYXlJbmRleCA9ICgKCQkJCQljdXJyZW50RGltZW5zaW9uWCA8IDAgfHwgY3VycmVudERpbWVuc2lvblkgPCAwIHx8IGN1cnJlbnREaW1lbnNpb25YID49IGJvdW5kWCB8fCBjdXJyZW50RGltZW5zaW9uWSA+PSBib3VuZFkgPwoJCQkJCS0xIDoKCQkJCQljdXJyZW50RGltZW5zaW9uWCAqIHN0cmlkZVggKyBjdXJyZW50RGltZW5zaW9uWQoJCQkJKTsKCQkJCWlmIChpbnRlcm5hbEFycmF5SW5kZXggIT09IC0xICYmIGdyaWRbaW50ZXJuYWxBcnJheUluZGV4XSAhPT0gMCkgewoJCQkJCWxldCBleGlzdGluZ1BvaW50ID0gc2FtcGxlUG9pbnRzW2dyaWRbaW50ZXJuYWxBcnJheUluZGV4XSAtIDFdOwoJCQkJCWlmIChNYXRoLnBvdyhwb2ludFswXSAtIGV4aXN0aW5nUG9pbnRbMF0sIDIpICsgTWF0aC5wb3cocG9pbnRbMV0gLSBleGlzdGluZ1BvaW50WzFdLCAyKSA8IHNxdWFyZVJhZGl1cykgewoJCQkJCQlyZXR1cm4gdHJ1ZTsKCQkJCQl9CgkJCQl9CgkJCX0KCQkJcmV0dXJuIGZhbHNlOwoJCX07CgkJbGV0IG5leHQgPSBmdW5jdGlvbiAoKSB7CgkJCXdoaWxlIChwcm9jZXNzTGlzdC5sZW5ndGggPiAwKSB7CgkJCQlsZXQgaW5kZXggPSBwcm9jZXNzTGlzdC5sZW5ndGggKiBybmcoKSB8IDA7CgkJCQlsZXQgY3VycmVudFBvaW50ID0gcHJvY2Vzc0xpc3RbaW5kZXhdOwoJCQkJbGV0IGN1cnJlbnRBbmdsZSA9IGN1cnJlbnRQb2ludFsyXTsKCQkJCWxldCB0cmllcyA9IGN1cnJlbnRQb2ludFszXTsKCQkJCWlmICh0cmllcyA9PT0gMCkgewoJCQkJCWN1cnJlbnRBbmdsZSA9IGN1cnJlbnRBbmdsZSArIChybmcoKSAtIDAuNSkgKiBwaURpdjMgKiA0OwoJCQkJfQoJCQkJZm9yICg7IHRyaWVzIDwgbWF4VHJpZXM7IHRyaWVzKyspIHsKCQkJCQlsZXQgbmV3UG9pbnQgPSBbCgkJCQkJCWN1cnJlbnRQb2ludFswXSArIE1hdGguY29zKGN1cnJlbnRBbmdsZSkgKiByYWRpdXNQbHVzRXBzaWxvbiwKCQkJCQkJY3VycmVudFBvaW50WzFdICsgTWF0aC5zaW4oY3VycmVudEFuZ2xlKSAqIHJhZGl1c1BsdXNFcHNpbG9uLAoJCQkJCQljdXJyZW50QW5nbGUsCgkJCQkJCTAKCQkJCQldOwoJCQkJCWlmICgKCQkJCQkJKG5ld1BvaW50WzBdID49IDAgJiYgbmV3UG9pbnRbMF0gPCB3aWR0aCkgJiYKCQkJCQkJKG5ld1BvaW50WzFdID49IDAgJiYgbmV3UG9pbnRbMV0gPCBoZWlnaHQpICYmCgkJCQkJCSFpbk5laWdoYm91cmhvb2QobmV3UG9pbnQpCgkJCQkJKSB7CgkJCQkJCWN1cnJlbnRQb2ludFsyXSA9IGN1cnJlbnRBbmdsZSArIGFuZ2xlSW5jcmVtZW50T25TdWNjZXNzICsgcm5nKCkgKiBhbmdsZUluY3JlbWVudDsKCQkJCQkJY3VycmVudFBvaW50WzNdID0gdHJpZXMgKyB0cmllc0luY3JlbWVudE9uU3VjY2VzczsKCQkJCQkJcmV0dXJuIGRpcmVjdEFkZFBvaW50KG5ld1BvaW50KTsKCQkJCQl9CgkJCQkJY3VycmVudEFuZ2xlID0gY3VycmVudEFuZ2xlICsgYW5nbGVJbmNyZW1lbnQ7CgkJCQl9CgkJCQlpZiAodHJpZXMgPj0gbWF4VHJpZXMpIHsKCQkJCQljb25zdCByID0gcHJvY2Vzc0xpc3QucG9wKCk7CgkJCQkJaWYgKGluZGV4IDwgcHJvY2Vzc0xpc3QubGVuZ3RoKSB7CgkJCQkJCXByb2Nlc3NMaXN0W2luZGV4XSA9IHI7CgkJCQkJfQoJCQkJfQoJCQl9CgkJCXJldHVybiBudWxsOwoJCX07CgkJaWYgKHNhbXBsZVBvaW50cy5sZW5ndGggPT09IDApIHsKCQkJYWRkUmFuZG9tUG9pbnQoKTsKCQl9CgkJd2hpbGUobmV4dCgpKSB7CgkJCWNvbnRpbnVlOwoJCX0KCQlyZXR1cm4gc2FtcGxlUG9pbnRzOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _shape, _radius, _tries) {
    /* Primitive */
    let shape = _shape;
    let radius = _radius;
    let tries = _tries;
    let rng = function () {
      return _nextRandomFloat_1(_self);
    };
    let piDiv3 = Math.PI / 3;
    let neighbourhood = [
      [0, 0],
      [0, -1],
      [-1, 0],
      [1, 0],
      [0, 1],
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
      [0, -2],
      [-2, 0],
      [2, 0],
      [0, 2],
      [-1, -2],
      [1, -2],
      [-2, -1],
      [2, -1],
      [-2, 1],
      [2, 1],
      [-1, 2],
      [1, 2],
    ];
    let neighbourhoodLength = neighbourhood.length;
    let width = shape[0];
    let height = shape[1];
    let maxTries = Math.max(3, Math.ceil(tries));
    let floatPrecisionMitigation = Math.max(
      1,
      Math.max(width, height) / 64 | 0,
    );
    let epsilonRadius = 1e-14 * floatPrecisionMitigation;
    let epsilonAngle = 2e-14;
    let squareRadius = radius * radius;
    let radiusPlusEpsilon = radius + epsilonRadius;
    let cellSize = radius * Math.SQRT1_2;
    let angleIncrement = Math.PI * 2 / maxTries;
    let angleIncrementOnSuccess = piDiv3 + epsilonAngle;
    let triesIncrementOnSuccess = Math.ceil(
      angleIncrementOnSuccess / angleIncrement,
    );
    let processList = [];
    let samplePoints = [];
    let gridShape = [
      Math.ceil(width / cellSize),
      Math.ceil(height / cellSize),
    ];
    let strideX = gridShape[1];
    let grid = new Uint32Array(gridShape[0] * gridShape[1]);
    let addRandomPoint = function () {
      return directAddPoint([
        rng() * width,
        rng() * height,
        rng() * Math.PI * 2,
        0,
      ]);
    };
    let directAddPoint = function (point) {
      let coordsOnly = [point[0], point[1]];
      processList.push(point);
      samplePoints.push(coordsOnly);
      let internalArrayIndex = ((point[0] / cellSize) | 0) * strideX +
        ((point[1] / cellSize) | 0);
      grid[internalArrayIndex] = samplePoints.length;
      return coordsOnly;
    };
    let inNeighbourhood = function (point) {
      let boundX = gridShape[0];
      let boundY = gridShape[1];
      let cellX = point[0] / cellSize | 0;
      let cellY = point[1] / cellSize | 0;
      for (
        let neighbourIndex = 0;
        neighbourIndex < neighbourhoodLength;
        neighbourIndex++
      ) {
        let currentDimensionX = cellX + neighbourhood[neighbourIndex][0];
        let currentDimensionY = cellY + neighbourhood[neighbourIndex][1];
        let internalArrayIndex =
          currentDimensionX < 0 || currentDimensionY < 0 ||
            currentDimensionX >= boundX || currentDimensionY >= boundY
            ? -1
            : currentDimensionX * strideX + currentDimensionY;
        if (internalArrayIndex !== -1 && grid[internalArrayIndex] !== 0) {
          let existingPoint = samplePoints[grid[internalArrayIndex] - 1];
          if (
            Math.pow(point[0] - existingPoint[0], 2) +
                Math.pow(point[1] - existingPoint[1], 2) < squareRadius
          ) {
            return true;
          }
        }
      }
      return false;
    };
    let next = function () {
      while (processList.length > 0) {
        let index = processList.length * rng() | 0;
        let currentPoint = processList[index];
        let currentAngle = currentPoint[2];
        let tries = currentPoint[3];
        if (tries === 0) {
          currentAngle = currentAngle + (rng() - 0.5) * piDiv3 * 4;
        }
        for (; tries < maxTries; tries++) {
          let newPoint = [
            currentPoint[0] + Math.cos(currentAngle) * radiusPlusEpsilon,
            currentPoint[1] + Math.sin(currentAngle) * radiusPlusEpsilon,
            currentAngle,
            0,
          ];
          if (
            (newPoint[0] >= 0 && newPoint[0] < width) &&
            (newPoint[1] >= 0 && newPoint[1] < height) &&
            !inNeighbourhood(newPoint)
          ) {
            currentPoint[2] = currentAngle + angleIncrementOnSuccess +
              rng() * angleIncrement;
            currentPoint[3] = tries + triesIncrementOnSuccess;
            return directAddPoint(newPoint);
          }
          currentAngle = currentAngle + angleIncrement;
        }
        if (tries >= maxTries) {
          const r = processList.pop();
          if (index < processList.length) {
            processList[index] = r;
          }
        }
      }
      return null;
    };
    if (samplePoints.length === 0) {
      addRandomPoint();
    }
    while (next()) {
      continue;
    }
    return samplePoints;
  }, ["self", "shape", "radius", "tries"]),
]]);
