const fixWebGL = (WebGLType) => {

    if (!WebGLType) return;

    const original = WebGLType.prototype.getParameter;

    WebGLType.prototype.getParameter = function (parameter) {
        const result = original.call(this, parameter);

        if (parameter === 0x846E && (!result || result.length < 2)) {
            return new Float32Array([1, 1]);
        }

        return result;
    };
};

fixWebGL(window.WebGLRenderingContext);
fixWebGL(window.WebGL2RenderingContext);
