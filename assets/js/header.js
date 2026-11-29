/*
 * Inserta una franja publicitaria independiente de la estructura de NewsExo.
 * La campaña activa promociona Higo.
 */
( function () {
	'use strict';

	function datosHigo() {
		if ( window.nbHeaderData && window.nbHeaderData.higo ) {
			return window.nbHeaderData.higo;
		}

		return {
			url: 'https://play.google.com/store/apps/details?id=com.higoapp.ve',
			logo: ''
		};
	}

	function crearPublicidadHigo() {
		var higo = datosHigo();
		var contenedor = document.createElement( 'div' );
		var enlace = document.createElement( 'a' );
		var etiqueta = document.createElement( 'span' );
		var marca = document.createElement( 'div' );
		var texto = document.createElement( 'div' );
		var titulo = document.createElement( 'strong' );
		var mensaje = document.createElement( 'span' );
		var detalle = document.createElement( 'small' );
		var boton = document.createElement( 'span' );

		contenedor.className = 'nb-publicidad-superior nb-publicidad-higo';
		enlace.className = 'nb-publicidad-higo__enlace';
		enlace.href = higo.url || 'https://play.google.com/store/apps/details?id=com.higoapp.ve';
		enlace.target = '_blank';
		enlace.rel = 'noopener noreferrer sponsored';
		enlace.setAttribute( 'aria-label', 'Publicidad de Higo. Muévete y envía con Higo' );

		etiqueta.className = 'nb-publicidad-higo__etiqueta';
		etiqueta.textContent = 'PUBLICIDAD';

		marca.className = 'nb-publicidad-higo__marca';
		if ( higo.logo ) {
			var logo = document.createElement( 'img' );
			logo.className = 'nb-publicidad-higo__logo';
			logo.src = higo.logo;
			logo.alt = '';
			logo.width = 64;
			logo.height = 64;
			marca.appendChild( logo );
		}

		texto.className = 'nb-publicidad-higo__texto';
		titulo.textContent = 'Higo';
		mensaje.textContent = 'Muévete y envía con Higo';
		detalle.textContent = 'Movilidad y envíos en Venezuela';
		texto.appendChild( titulo );
		texto.appendChild( mensaje );
		texto.appendChild( detalle );
		marca.appendChild( texto );

		boton.className = 'nb-publicidad-higo__boton';
		boton.textContent = 'Conoce Higo →';

		enlace.appendChild( etiqueta );
		enlace.appendChild( marca );
		enlace.appendChild( boton );
		contenedor.appendChild( enlace );

		return contenedor;
	}

	// Inserta una franja propia; nunca vacía ni reemplaza nodos del tema.
	function convertirCabecera() {
		if ( document.querySelector( '.nb-topbar-publicidad--higo' ) ) {
			return true;
		}

		if ( ! document.body ) {
			return false;
		}

		var franja = document.createElement( 'div' );
		franja.className = 'nb-topbar-publicidad nb-topbar-publicidad--higo';
		franja.dataset.nbPublicidad = 'higo';
		franja.appendChild( crearPublicidadHigo() );

		var cabecera = document.querySelector( '#masthead, .site-header, header.header' );
		if ( cabecera && cabecera.parentNode && ! cabecera.closest( 'main, article, footer' ) ) {
			cabecera.parentNode.insertBefore( franja, cabecera );
		} else {
			document.body.insertBefore( franja, document.body.firstChild );
		}

		return true;
	}

	function iniciar() {
		if ( convertirCabecera() ) {
			return;
		}

		var intentos = 0;
		var temporizador = window.setInterval( function () {
			intentos += 1;

			if ( convertirCabecera() || intentos >= 30 ) {
				window.clearInterval( temporizador );
			}
		}, 250 );
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', iniciar );
	} else {
		iniciar();
	}
}() );
