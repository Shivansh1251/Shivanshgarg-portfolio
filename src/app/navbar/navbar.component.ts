import {ChangeDetectionStrategy, ChangeDetectorRef, Component, HostListener, OnInit} from '@angular/core';

declare var data : any;
declare var identity : any;

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrls: ['./navbar.component.css'],
    standalone: false
})

export class NavbarComponent implements OnInit {
	public navbarData = data['NavBar'];
	public identityData = identity;
	public activeClass: String = "Home";

	public navbarProfileVisibility : boolean = false;
	public sticky : boolean = false;
	public animation : string = "";

	constructor(private changeDetectorRef: ChangeDetectorRef) {}

	ngOnInit(): void {
		window.addEventListener('keydown',(event)=>{
			if (event.code === "Escape" && this.navbarProfileVisibility){
				this.removeProfile();
			}
		})
	}
	ngAfterViewInit(){
		let navTabs: any = document.querySelectorAll('.nav-link a');
		for (const navTab of navTabs) {
			navTab.addEventListener('click',(event:any) => event.preventDefault());
		}
	}

	@HostListener('window:scroll')
	onWindowScroll(){
		const scroll = scrollY + 10;
		this.sticky = scroll + 50 >= window.innerHeight;
		// Switching About tabs changes the positions of the sections below.
		for (const link of this.navbarData.links) {
			const section = document.getElementById(link.toLowerCase());
			if (section && section.offsetTop <= scroll) this.activeClass = link;
		}
	}

	@HostListener('window:resize', ['$event'])
	onResize(){
		if (window.innerWidth >= 992 && this.navbarProfileVisibility) {
			this.navbarProfileVisibility = false;
		}
	}

	public scrollTo (target : any, duration = 1500, element : any = document.scrollingElement) {
		if (element.scrollTop === target) return;

		const cosParameter = (element.scrollTop - target) / 2;
		let scrollCount = 0;
		let oldTimestamp : any = null;

		const step = (newTimestamp : any)=>{
			if (oldTimestamp !== null) {
				scrollCount += Math.PI * (newTimestamp - oldTimestamp) / duration;
				if (scrollCount >= Math.PI) {
					element.scrollTop = target;
					return target;
				}else{
					element.scrollTop = cosParameter + target + cosParameter * Math.cos(scrollCount);
				}
			}
			oldTimestamp = newTimestamp;
			window.requestAnimationFrame(step);
		}
		window.requestAnimationFrame(step);
	}

	updateActiveLink(navLink : String) {
		this.activeClass = navLink;
		let t = 0;
		if(this.navbarProfileVisibility) {
			this.removeProfile();
			t = 900;
		}
		setTimeout(()=>{
			let element = document.getElementById(navLink.toLowerCase());
			if(element) {
				this.scrollTo(element.offsetTop);
			}
		},t);
	}

	public removeProfile() {
		this.animation = 'slideOutRight 1s forwards';
		this.changeDetectorRef.detectChanges();
		
		setTimeout(()=>{
			this.navbarProfileVisibility = false;
			if(this.animation === 'slideOutRight 1s forwards'){
				this.animation = '';
				this.changeDetectorRef.detectChanges();
			}
		},1000);
	}

	public addProfile() {
		this.navbarProfileVisibility = true;
		this.animation = 'slideInLeft 1s forwards';
	}
}
